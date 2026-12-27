import { createClient } from "npm:@supabase/supabase-js@2";
import { sendPushBatch } from "npm:@mmmike/web-push/send";

type EventRecord = { id?: number | string; event_type?: string; title?: string; body?: string; target_url?: string; tag?: string; source_table?: string; source_id?: string; };
type Audience = "admin" | "user";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_ROLE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const VAPID_PUBLIC_KEY = Deno.env.get("VAPID_PUBLIC_KEY")!;
const VAPID_PRIVATE_KEY = Deno.env.get("VAPID_PRIVATE_KEY")!;
const VAPID_SUBJECT = Deno.env.get("VAPID_SUBJECT") || "https://doananhtuant02.github.io/LearnExcelwithme/";
const ADMIN_PUSH_WEBHOOK_SECRET = Deno.env.get("ADMIN_PUSH_WEBHOOK_SECRET")!;

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE, { auth: { persistSession: false, autoRefreshToken: false } });

function json(status: number, payload: Record<string, unknown>) {
  return Response.json(payload, { status, headers: { "cache-control": "no-store" } });
}

async function resolveUserPayload(record: EventRecord) {
  const sourceId = String(record.source_id || "").trim();
  if (!sourceId) throw new Error("USER_PUSH_SOURCE_ID_MISSING");

  if (record.source_table === "user_notifications" || record.event_type === "user_notification") {
    const { data, error } = await supabase.from("user_notifications")
      .select("id,user_id,type,title,content,source_type,source_id").eq("id", sourceId).maybeSingle();
    if (error) throw error;
    if (!data) throw new Error("USER_NOTIFICATION_NOT_FOUND");
    return {
      audience: "user" as const,
      targetUserId: data.user_id as string,
      title: String(data.title || "Bạn có thông báo mới"),
      body: data.source_type === "admin_chat" ? "Admin đã gửi cho bạn một tin nhắn mới. Mở LearnExcelwithme để xem." : String(data.content || "Có thông báo mới từ LearnExcelwithme."),
      url: data.source_type === "admin_chat" ? "index.html?avp-open-chat=1" : "index.html?avp-open-notifications=1",
      tag: "avp-user-" + (data.type || "notification"),
    };
  }

  if (record.source_table === "system_notifications" || record.event_type === "system_notification") {
    const { data, error } = await supabase.from("system_notifications")
      .select("id,title,content,category,target_type,target_user_id,starts_at,expires_at,is_active").eq("id", sourceId).maybeSingle();
    if (error) throw error;
    if (!data) throw new Error("SYSTEM_NOTIFICATION_NOT_FOUND");
    const now = Date.now();
    const startsAt = Date.parse(String(data.starts_at || ""));
    const expiresAt = data.expires_at ? Date.parse(String(data.expires_at)) : null;
    if (!data.is_active || (Number.isFinite(startsAt) && startsAt > now) || (expiresAt !== null && Number.isFinite(expiresAt) && expiresAt <= now)) return null;
    const targetType = data.target_type === "user" ? "user" : "all";
    if (targetType === "user" && !data.target_user_id) throw new Error("SYSTEM_NOTIFICATION_TARGET_MISSING");
    return {
      audience: "user" as const,
      targetType,
      targetUserId: targetType === "user" ? String(data.target_user_id) : null,
      title: String(data.title || "Thông báo mới từ LearnExcelwithme"),
      body: String(data.content || "LearnExcelwithme có thông báo mới."),
      url: "index.html?avp-open-notifications=1&notification=" + encodeURIComponent(sourceId),
      tag: "avp-system-" + sourceId,
    };
  }
  throw new Error("USER_PUSH_SOURCE_TABLE_UNSUPPORTED");
}

async function loadSubscriptions(payload: any) {
  if (payload.audience === "admin") {
    const { data, error } = await supabase.from("admin_push_subscriptions").select("endpoint,p256dh,auth").eq("enabled", true);
    if (error) throw error;
    return (data || []).filter((row) => row.endpoint && row.p256dh && row.auth).map((row) => ({ endpoint: row.endpoint, keys: { p256dh: row.p256dh, auth: row.auth } }));
  }
  let query = supabase.from("avp_chat_push_subscriptions").select("endpoint,p256dh,auth_key").eq("role", "user");
  if (payload.targetUserId) query = query.eq("user_id", payload.targetUserId);
  const { data, error } = await query;
  if (error) throw error;
  return (data || []).filter((row) => row.endpoint && row.p256dh && row.auth_key).map((row) => ({ endpoint: row.endpoint, keys: { p256dh: row.p256dh, auth: row.auth_key } }));
}

async function disableGoneEndpoints(audience: Audience, endpoints: string[]) {
  if (!endpoints.length) return;
  if (audience === "admin") {
    const { error } = await supabase.from("admin_push_subscriptions").update({ enabled: false, updated_at: new Date().toISOString() }).in("endpoint", endpoints);
    if (error) throw error;
    return;
  }
  const { error } = await supabase.from("avp_chat_push_subscriptions").delete().eq("role", "user").in("endpoint", endpoints);
  if (error) throw error;
}

async function updateEventResult(id: number | string | undefined, delivered: number, failed: number, errorText: string | null) {
  if (!id) return;
  const { error } = await supabase.from("admin_push_events").update({ push_sent_at: new Date().toISOString(), push_count: delivered, push_error: failed ? (errorText || String(failed) + " push(es) failed") : errorText }).eq("id", id);
  if (error) console.error("Could not update admin_push_events result", error);
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") return json(200, { ok: true });
  const webhookSecret = req.headers.get("x-avp-webhook-secret");
  if (!ADMIN_PUSH_WEBHOOK_SECRET || webhookSecret !== ADMIN_PUSH_WEBHOOK_SECRET) return json(401, { ok: false, error: "UNAUTHORIZED_WEBHOOK" });

  try {
    const payload = await req.json();
    const record: EventRecord = payload?.record ?? payload ?? {};
    if (!record?.title && !record?.source_id) return json(400, { ok: false, reason: "NO_EVENT_RECORD" });

    let message: any;
    const isUserEvent = record.event_type === "user_notification" || record.source_table === "user_notifications" || record.event_type === "system_notification" || record.source_table === "system_notifications";
    if (isUserEvent) {
      message = await resolveUserPayload(record);
      if (!message) {
        await updateEventResult(record.id, 0, 0, "NOT_ACTIVE_OR_NOT_STARTED");
        return json(200, { ok: true, audience: "user", delivered: 0, reason: "NOT_ACTIVE_OR_NOT_STARTED" });
      }
    } else {
      message = { audience: "admin", title: record.title || "Anh Văn Phòng", body: record.body || "Có phản hồi mới từ người dùng.", url: record.target_url || "admin.html", tag: record.tag || ("avp-" + (record.event_type || "event")) };
    }

    const subscriptions = await loadSubscriptions(message);
    if (!subscriptions.length) {
      await updateEventResult(record.id, 0, 0, "NO_SUBSCRIPTIONS");
      return json(200, { ok: true, audience: message.audience, delivered: 0, reason: "NO_SUBSCRIPTIONS" });
    }

    const result = await sendPushBatch(subscriptions, { title: message.title, body: message.body, url: message.url, tag: message.tag },
      { publicKey: VAPID_PUBLIC_KEY, privateKey: VAPID_PRIVATE_KEY, subject: VAPID_SUBJECT },
      { ttl: 86400, urgency: "high", concurrency: 20 });

    const goneEndpoints = (result.gone ?? []).map((item: any) => typeof item === "string" ? item : item?.endpoint).filter(Boolean);
    await disableGoneEndpoints(message.audience, goneEndpoints);
    const failedCount = Array.isArray(result.failed) ? result.failed.length : 0;
    await updateEventResult(record.id, Number(result.delivered || 0), failedCount, failedCount ? String(failedCount) + " push(es) failed" : null);

    return json(200, { ok: true, audience: message.audience, delivered: Number(result.delivered || 0), gone: goneEndpoints.length, failed: failedCount });
  } catch (error) {
    console.error("admin-web-push", error instanceof Error ? error.message : "UNKNOWN_ERROR");
    return json(500, { ok: false, error: error instanceof Error ? error.message : "UNKNOWN_ERROR" });
  }
});