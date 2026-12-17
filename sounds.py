"""Generate original drum references. Run with Python, NumPy and SciPy."""
from pathlib import Path
import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
import json
out=Path('dist/audio')
out.mkdir(exist_ok=True)
sr=44100
rng=np.random.default_rng(1168)
# body frequency, suggested batter and resonant lug frequencies, body decay in seconds
sets=[
[(158,240,325,.19),(190,285,365,.32),(222,330,405,.46)],
[(137,207,230,.27),(161,245,268,.51),(185,276,310,.82)],
[(108,163,185,.31),(126,190,213,.58),(147,222,248,.85)],
[(72,110,125,.36),(85,128,145,.65),(98,148,167,.94)],
[(48,72,83,.19),(56,85,96,.37),(66,100,111,.74)]]
t=np.arange(round(1.8*sr))/sr
def noise(lo,hi):
    y=sosfilt(butter(2,[lo,hi],fs=sr,output='sos',btype='bandpass'),rng.normal(size=t.size))
    return y/np.std(y)
def strike(i,j,hz,decay):
    sn=i==0
    kick=i==4
    bend=.118 if kick else .044
    tau=.026 if kick else .017
    phase=2*np.pi*hz*(t+bend*tau*(1-np.exp(-t/tau)))
    signal=np.zeros_like(t)
    for k,(ratio,weight,length) in enumerate([(1,1,1),(1.593,.41,.69),(2.14,.28,.45),(2.296,.18,.51),(2.66,.14,.32),(2.92,.1,.36),(3.5,.1,.24),(4.09,.075,.22),(5.4,.05,.12)]):
        amp=weight*(1 if not k else (.53 if kick else 1)*(.78+.18*j))
        env=10**(-t/(decay*length))
        signal+=amp*env*(.8*np.sin(phase*ratio)+.2*np.sin(phase*ratio*1.013))
    signal*=1-np.exp(-t/.001)
    signal+=noise(550,3600 if kick else 8400)*(.36 if not kick else [.54,.32,.13][j])*np.exp(-t/(.005 if not kick else .007))
    signal+=noise(180,1100)*.24*np.exp(-t/.018)
    if sn:
        wire=noise(1750,12200)+.56*noise(850,3300)
        signal+=wire*(.29+.09*j)*(1-np.exp(-t/.0017))*10**(-t/[.092,.155,.235][j])*(1+.19*np.sin(phase))
    signal+=.032*noise(160,7000)*np.exp(-t/.05)
    signal*=np.minimum(1,t/.00035)
    dry=signal.copy()
    for delta,scale in [(.008,.07),(.013,-.05),(.022,.048),(.038,.03)]:
        n=int(delta*sr);signal[n:]+=scale*dry[:-n]
    signal=np.tanh(signal*.85)
    signal*=np.minimum(1,(1.8-t)/.045)
    return signal*(.79/np.max(np.abs(signal)))
for i,group in enumerate(sets):
    clips=[]
    for j,(f,b,r,d) in enumerate(group):
        x=strike(i,j,f,d)
        clips.append(x)
        write(out/f'{i}-{j}.wav',sr,(x*32767).astype('<i2'))
    write(out/f'{i}-all.wav',sr,(np.concatenate(clips)*32767).astype('<i2'))
Path('notes.json').write_text(json.dumps(sets))
