#!/bin/sh
set -e

host="$1"
port="$2"

echo "Waiting for $host:$port to be ready..."
until nc -z "$host" "$port"; do
  echo "Not ready yet, sleeping..."
  sleep 2
done

echo "$host:$port is up — starting NGINX"
exec "$@"
