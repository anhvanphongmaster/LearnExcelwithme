(function(){
  // Shared theme state is handled by the current page shell. This file loads the admin tab grouping module.

  function loadCss(href,key){
    if(document.querySelector('link[data-'+key+']'))return;
    var link=document.createElement('link');link.rel='stylesheet';link.href=href;link.setAttribute('data-'+key,'1');document.head.appendChild(link);
  }
  function loadJs(src,key){
    if(document.querySelector('script[data-'+key+']'))return;
    var script=document.createElement('script');script.src=src;script.defer=true;script.setAttribute('data-'+key,'1');document.head.appendChild(script);
  }

  var page=(location.pathname.split('/').pop()||'index.html').toLowerCase();

  if(page==='admin.html'){
    loadCss('admin-ui-v2.css?v=20260913-adminui3','avp-admin-ui-v2');
    loadCss('admin-ui-v2-final.css?v=20260914-adminfinal4','avp-admin-ui-v2-final');
    loadCss('admin-groups-a.css?v=20261220-groups1','avp-admin-groups-a');
    loadCss('admin-groups-b.css?v=20261220-groups1','avp-admin-groups-b');
    loadJs('admin-groups-v1.js?v=20261001-groups1','avp-admin-groups-v1');
  }

  // Respect the user's saved theme. Navigation V2 owns the theme controls.
})();