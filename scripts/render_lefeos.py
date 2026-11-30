"""Render the portfolio's illustrative radial pulse. Requires numpy, matplotlib, Pillow and ffmpeg."""
import argparse
from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.animation import FFMpegWriter
from PIL import Image

parser = argparse.ArgumentParser()
parser.add_argument('--ffmpeg', default='ffmpeg')
args = parser.parse_args()
matplotlib.rcParams.update({'animation.ffmpeg_path': args.ffmpeg,
    'font.family': 'serif', 'font.serif': ['DejaVu Serif'], 'font.size': 8})
root = Path(__file__).resolve().parents[1]
fig = plt.figure(figsize=(6.4, 4.4), dpi=120, facecolor='white')
ax = fig.add_axes([-.06, -.06, 1.1, 1.12], projection='3d')
ax.view_init(elev=29, azim=-55)
ax.set_box_aspect((1, 1, .34))
ax.set(xlim=(-5, 5), ylim=(-5, 5), zlim=(0, .55),
       xticks=[-4, 0, 4], yticks=[-4, 0, 4], zticks=[0, .5])
ax.set_xlabel('$x$', labelpad=-6)
ax.set_ylabel('$y$', labelpad=-6)
ax.tick_params(pad=-3, labelsize=7)
for axis in (ax.xaxis, ax.yaxis, ax.zaxis):
    axis.set_pane_color((.98, .98, .98, 1))
    axis._axinfo['grid'].update(color='#d8d8d8', linewidth=.4)
    axis.line.set_color('#777777')
fig.text(.06, .92, 'Radial displacement', fontsize=9)
x = np.linspace(-5, 5, 101)
X, Y = np.meshgrid(x, x)
R = np.hypot(X, Y)
surface = None

def draw(t):
    global surface
    if surface is not None:
        surface.remove()
    Z = .5 * np.exp(-((R-t-2)/.6)**2)
    surface = ax.plot_surface(X, Y, Z, cmap='viridis', vmin=0, vmax=.5,
        rcount=101, ccount=101, linewidth=.12, edgecolor=(.12,.2,.2,.16),
        antialiased=True)

draw(.4)
fig.canvas.draw()
Image.fromarray(np.asarray(fig.canvas.buffer_rgba())[:,:,:3]).save(
    root / 'Projects/lefeos_gauge_deformation.webp', quality=95)
writer = FFMpegWriter(fps=24, codec='libx264', extra_args=['-crf','20','-pix_fmt','yuv420p','-movflags','+faststart'])
with writer.saving(fig, str(root / 'Projects/lefeos_gauge_deformation.mp4'), dpi=120):
    for t in np.linspace(-2.9, 5.8, 168):
        draw(t)
        writer.grab_frame()
plt.close(fig)
