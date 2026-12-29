#!/usr/bin/env python3
"""Restore the bundled snapshot to a Git remote with no existing refs, without force."""
from pathlib import Path
import hashlib, os, re, shutil, subprocess, sys, tempfile
ROOT=Path(__file__).resolve().parent
def main():
    target=sys.argv[1] if len(sys.argv)>1 else input("Paste an EMPTY Git repository URL or path and press Enter\n> ").strip()
    if not target or target.startswith("-") or "::" in target or "\n" in target or "\r" in target:
        raise SystemExit("Choose a standard empty Git remote.")
    local=Path(target).expanduser()
    if local.exists(): target=str(local.resolve())
    elif not re.match(r"^(https://[^/@\s]+/|ssh://[^/\s]+/|git@[\w.-]+:)",target):
        raise SystemExit("Use HTTPS without credentials, SSH, or an existing local bare Git path.")
    def git(*args,cwd=ROOT,read=False):
        return subprocess.run(["git",*args],cwd=cwd,check=True,stdout=subprocess.PIPE if read else None).stdout
    if git("ls-remote","--refs",target,read=True).strip():
        raise SystemExit("Stopped. The destination already contains refs. No changes made.")
    listing=ROOT/"BACKUP.sha256"
    if not listing.is_file(): raise SystemExit("Missing BACKUP.sha256")
    with tempfile.TemporaryDirectory(prefix="teles-restore-") as td:
        out=Path(td)
        paths=[]
        for record in listing.read_text(encoding="utf8").splitlines():
            digest,mode,rel=record.split(" ",2)
            p=ROOT/rel
            if Path(rel).is_absolute() or ".." in Path(rel).parts or ".git" in Path(rel).parts or p.is_symlink() or not p.resolve().is_relative_to(ROOT):
                raise SystemExit("Invalid path in the manifest.")
            if hashlib.sha256(p.read_bytes()).hexdigest()!=digest:
                raise SystemExit("Backup changed. Restore the original archive first. File "+rel)
            file=out/rel
            file.parent.mkdir(parents=True,exist_ok=True)
            shutil.copyfile(p,file)
            file.chmod(int(mode,8))
            paths.append((rel,mode))
        shutil.copyfile(listing,out/listing.name)
        git("init","-q","-b","main",cwd=out)
        git("config","core.autocrlf","false",cwd=out)
        git("add","-f","--all",cwd=out)
        for rel,mode in paths:
            if mode=="755": git("update-index","--chmod=+x","--",rel,cwd=out)
        git("-c","user.name=Telesstyle restore","-c","user.email=telesstyle@users.noreply.github.com","commit","-qm","Restore the verified telesstyle snapshot",cwd=out)
        git("push",target,"HEAD:refs/heads/main",cwd=out)
        head=git("rev-parse","HEAD",cwd=out,read=True).strip()
        if not git("ls-remote",target,"refs/heads/main",cwd=out,read=True).startswith(head+b"\t"):
            raise SystemExit("Push returned but the branch could not be verified.")
        print("Verified new main at",head.decode())
if __name__=="__main__":
    main()
