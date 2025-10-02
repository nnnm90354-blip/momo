import http.server
import os

# تغيير المجلد الحالي إلى مجلد public
os.chdir('public')

# طباعة المجلد الحالي للتأكد
print(f"\n=== معلومات الخادم ===")
print(f"المجلد: {os.getcwd()}")
print("الملفات الموجودة:")
for file in os.listdir():
    print(f"- {file}")
print("=" * 30)

# إعداد وتشغيل الخادم
PORT = 3000
print(f"\nجاري تشغيل الخادم على المنفذ {PORT}...")
print(f"افتح المتصفح على: http://localhost:{PORT}")
print("اضغط Ctrl+C للإيقاف")
print("=" * 30)

# تشغيل الخادم
server = http.server.HTTPServer(
    ('localhost', PORT),
    http.server.SimpleHTTPRequestHandler
)

try:
    server.serve_forever()
except KeyboardInterrupt:
    print("\nتم إيقاف الخادم")