# usage: python3.12 shot.py URL OUT.png W H [js-to-run-before-shot] [wait-ms]
import sys, gi
gi.require_version('Gtk','3.0'); gi.require_version('WebKit2','4.1')
from gi.repository import Gtk, WebKit2, GLib
url,out,W,H=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4])
js=sys.argv[5] if len(sys.argv)>5 else ''
wait=int(sys.argv[6]) if len(sys.argv)>6 else 2500
win=Gtk.OffscreenWindow(); wv=WebKit2.WebView(); wv.set_size_request(W,H); win.add(wv); win.show_all()
s=wv.get_settings(); s.set_enable_write_console_messages_to_stdout(True)
def snap():
    def done(w,res):
        surf=w.get_snapshot_finish(res); surf.write_to_png(out); Gtk.main_quit()
    wv.get_snapshot(WebKit2.SnapshotRegion.VISIBLE,WebKit2.SnapshotOptions.NONE,None,done)
    return False
def ran(w,res):
    try:
        r=w.run_javascript_finish(res); v=r.get_js_value(); print('JS:',v.to_string())
    except Exception as e: print('JSERR',e)
    GLib.timeout_add(900,snap)
def loaded(w,ev):
    if ev==WebKit2.LoadEvent.FINISHED:
        def go():
            if js: wv.run_javascript(js,None,ran)
            else: snap()
            return False
        GLib.timeout_add(wait,go)
wv.connect('load-changed',loaded); wv.load_uri(url)
GLib.timeout_add(60000,lambda:(print('TIMEOUT'),Gtk.main_quit()))
Gtk.main()
