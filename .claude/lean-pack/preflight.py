import json, shutil, subprocess, os

def git(*args):
    try:
        p=subprocess.run(['git',*args],capture_output=True,text=True,timeout=15)
        return p.stdout.strip()[:4000] if p.returncode==0 else None
    except (OSError,subprocess.TimeoutExpired): return None
print(json.dumps({'branch':git('branch','--show-current'),'sha':git('rev-parse','HEAD'),'status':git('status','--porcelain','-uno'),'tools':{x:bool(shutil.which(x)) for x in ['claude','graphify','rg','ast-grep','gh','jq']},'api_key_present':bool(os.environ.get('ANTHROPIC_API_KEY'))},indent=2))
