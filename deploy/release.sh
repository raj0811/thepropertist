#!/bin/bash
# Runs on the server, as root, for each deployment: release.sh <release-id>
set -euo pipefail
ID="$1"
[[ "$ID" =~ ^[A-Za-z0-9-]+$ ]] || { echo "Bad release id"; exit 1; }
BASE=/opt/thepropertist
NEW="$BASE/releases/$ID"
PREVIOUS="$(readlink -f "$BASE/current" 2>/dev/null || true)"

install -m 600 -o root -g root /tmp/thepropertist.env /etc/thepropertist/env
rm -f /tmp/thepropertist.env
rm -rf "$NEW"
mkdir -p "$NEW"
tar -xzf /tmp/thepropertist.tgz -C "$NEW" --no-same-owner
rm -f /tmp/thepropertist.tgz

ln -sfn "$NEW" "$BASE/current"
systemctl restart thepropertist

for _ in $(seq 1 30); do
  if curl -fsS -o /dev/null http://127.0.0.1:4000/; then
    echo "Release $ID is up"
    ls -1dt "$BASE"/releases/* | tail -n +4 | xargs -r rm -rf
    exit 0
  fi
  sleep 2
done

echo "Release $ID did not start. Last log lines:"
journalctl -u thepropertist -n 40 --no-pager
if [ -n "$PREVIOUS" ] && [ "$PREVIOUS" != "$NEW" ] && [ -d "$PREVIOUS" ]; then
  echo "Going back to $PREVIOUS"
  ln -sfn "$PREVIOUS" "$BASE/current"
  systemctl restart thepropertist
fi
exit 1
