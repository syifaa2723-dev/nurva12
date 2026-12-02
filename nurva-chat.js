/* NURVA chat badge: menghitung pesan belum dibaca dan mengisi elemen [data-chat-badge].
   Pesan = nurva_chat + cerita anak (nurva_mood_stories, khusus untuk orang tua). */
(function(){
  function J(k){ try{ var v = JSON.parse(localStorage.getItem(k)); return Array.isArray(v) ? v : []; }catch(e){ return []; } }
  function unread(){
    var role = localStorage.getItem('nurva_role') === 'child' ? 'child' : 'parent';
    var other = role === 'child' ? 'parent' : 'child';
    var seen = parseInt(localStorage.getItem('nurva_chat_seen_' + role) || '0', 10) || 0;
    var cleared = parseInt(localStorage.getItem('nurva_chat_cleared_at') || '0', 10) || 0;
    var from = Math.max(seen, cleared);
    var n = J('nurva_chat').filter(function(m){ return m.from === other && m.time > from; }).length;
    if(role === 'parent') n += J('nurva_mood_stories').filter(function(s){ return s.time > from; }).length;
    return n;
  }
  function paint(){
    var n = unread();
    document.querySelectorAll('[data-chat-badge]').forEach(function(el){
      el.textContent = n > 9 ? '9+' : String(n);
      el.style.display = n > 0 ? 'inline-flex' : 'none';
    });
  }
  window.NurvaChat = { unread: unread, paint: paint };
  document.addEventListener('DOMContentLoaded', paint);
  window.addEventListener('load', paint);
  window.addEventListener('storage', paint);
  setInterval(paint, 4000);
})();
