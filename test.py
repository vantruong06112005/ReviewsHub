from playwright.sync_api import sync_playwright
import http.server as h, threading,json,hashlib,pathlib
print('SHA256',hashlib.sha256(pathlib.Path('ReviewHub.html').read_bytes()).hexdigest())
s=h.HTTPServer(('127.0.0.1',0),h.SimpleHTTPRequestHandler)
threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 print('Linux Chromium',b.version,'HTTP loopback')
 t=b.new_page();t.set_default_timeout(3000)
 t.goto(f'http://127.0.0.1:{s.server_port}/ReviewHub.html')
 click=lambda x:t.get_by_role('button',name=x,exact=True).click()
 t.fill('[name=question]','<b>Test</b>');click('Tạo khảo sát')
 assert t.inner_text('h3')=='<b>Test</b>';print('PASS 01')
 click('Cộng tác viên');t.fill('textarea','A');click('Gửi phản hồi')
 assert not t.locator('textarea').count();print('PASS 02')
 click('Quản trị');click('Từ chối');click('Cộng tác viên');t.fill('textarea','B');click('Gửi phản hồi')
 assert t.locator('#stats b').last.inner_text().startswith('0')
 print('PASS 03')
 click('Quản trị');click('Duyệt');t.reload()
 assert '1/1' in t.inner_text('main') and t.locator('#stats b').last.inner_text().replace(',','.').startswith('10.000')
 print('PASS 04')
 with t.expect_download() as d:click('Sao lưu JSON')
 assert [a['state'] for a in json.loads(d.value.path().read_text())[0]['answers']]==[2,1]
 print('PASS 05')
