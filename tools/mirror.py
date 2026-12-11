import os, re, sys, urllib.request, urllib.parse

OUT = sys.argv[1]
BASE = "https://totalenglish.com.ar"
PAGES = ["/", "/es/", "/project", "/es/project", "/success", "/es/success",
         "/project/budget-planner-finance-app", "/project/bitbo-bitcoin-stats-data",
         "/project/digital-product-design-solution", "/project/design-for-internet-sharing-app",
         "/es/project/budget-planner-finance-app", "/es/project/bitbo-bitcoin-stats-data",
         "/es/project/digital-product-design-solution", "/es/project/design-for-internet-sharing-app"]
UA = {"User-Agent": "Mozilla/5.0"}
FR = re.compile(r'https://(?:framerusercontent\.com|app\.framerstatic\.com)/[^"\'\s)\\,]+')
REL = re.compile(r'''(?:from|import)\s*\(?\s*["'](\.{1,2}/[^"']+\.mjs)["']''')

def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()

def local(url):
    p = urllib.parse.urlparse(url)
    return "/_fr/" + p.netloc.split(".")[0] + p.path

seen = {}
queue = []

def enqueue(url):
    url = url.split("?")[0].split("#")[0].rstrip("\\")
    if url not in seen:
        seen[url] = None
        queue.append(url)
    return url

def rewrite(text):
    def sub(m):
        u = enqueue(m.group(0))
        return local(u)
    return FR.sub(sub, text)

for page in PAGES:
    html = get(BASE + page).decode("utf-8")
    html = rewrite(html)
    # drop Framer analytics / editor bar
    html = re.sub(r'<script[^>]*events\.framer\.com[^>]*></script>', '', html)
    html = re.sub(r'<script[^>]*framer\.com/edit[^<]*</script>', '', html)
    path = page.strip("/")
    dest = os.path.join(OUT, path, "index.html") if path else os.path.join(OUT, "index.html")
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    open(dest, "w").write(html)
    print("page", page)

while queue:
    url = queue.pop()
    if url.endswith("/") or "." not in url.rsplit("/",1)[-1]: continue
    dest = OUT + local(url)
    try:
        data = get(url)
    except Exception as e:
        print("FAIL", url, e); continue
    if url.endswith((".mjs", ".js", ".json", ".css", ".svg")):
        t = data.decode("utf-8", "replace")
        for rel in REL.findall(t):
            enqueue(urllib.parse.urljoin(url, rel))
        t = rewrite(t)
        data = t.encode("utf-8")
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    open(dest, "wb").write(data)

print("assets", len(seen))
