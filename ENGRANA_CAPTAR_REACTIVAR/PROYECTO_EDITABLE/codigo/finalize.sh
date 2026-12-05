#!/usr/bin/env bash
# Une imagen + mezcla, crea versiones ligeras y extrae fondos de portada.
set -euo pipefail
cd "$(dirname "$0")/../.."
A=AUDIO/mezcla_final_48k.wav
for f in v h; do
  case $f in v) N=vertical_1080x1920; FT=3.8;; h) N=horizontal_1920x1080; FT=3.8;; esac
  ffmpeg -v error -y -i VIDEO_FINAL/_imagen_$f.mp4 -i $A -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -ar 48000 \
    -shortest -movflags +faststart VIDEO_FINAL/ENGRANA_Captar_Reactivar_$N.mp4
  ffmpeg -v error -y -i VIDEO_FINAL/ENGRANA_Captar_Reactivar_$N.mp4 -c:v libx264 -preset slow -b:v 8M -maxrate 10M -bufsize 16M \
    -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart VIDEO_FINAL/ENGRANA_Captar_Reactivar_${N}_ligero.mp4
  ffmpeg -v error -y -ss $FT -i MOTION_GRAPHICS/_base_sin_rotulos_$f.mp4 -frames:v 1 -q:v 2 PORTADAS/_fondo_$f.jpg
done
