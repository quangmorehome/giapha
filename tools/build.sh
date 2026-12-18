#!/bin/sh
# Thứ tự bắt buộc: cay3d trước, mods sau (patch_cay3d2 ghi đè vùng giữa cay3d.js và dòng khởi động)
cd "$(dirname "$0")/.." && python3 tools/patch_cay3d2.py && python3 tools/patch_mod.py
