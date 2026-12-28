"""Verify every public HTML route including legacy QR targets."""
import concurrent.futures
import pathlib
import subprocess
import sys

base = "https://portfolio.gtmflow.co.uk/"
legacy = "https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/"


def verify(path):
    route = path.as_posix().removesuffix("index.html")
    for prefix in (base, legacy):
        result = subprocess.run([
            "curl", "-fsSL", "--proto", "=https", "--max-time", "14",
            "--retry", "1", "-w", "\\n%{url_effective} %{http_code} %{remote_ip}",
            prefix + route
        ], capture_output=True)
        body, _, info = result.stdout.rpartition(b"\n")
        print(prefix + route, info.decode(), result.stderr.decode().strip())
        if (result.returncode or not info.startswith((base + route + " 200 ").encode())
                or b"<html" not in body.lower()):
            return False
    return True


if __name__ == "__main__":
    paths = sorted(pathlib.Path(".").rglob("*.html"))
    with concurrent.futures.ThreadPoolExecutor(5) as pool:
        results = list(pool.map(verify, paths))
    print(sum(results), "of", len(paths), "routes passed both checks")
    sys.exit(not paths or not all(results))
