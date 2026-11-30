# Kafeneio Ai API.
#
# Build from the REPOSITORY ROOT, because the image also needs data/ (SMS templates):
#   docker build -f apps/api/Dockerfile -t kafeneio-api .
# On Railway or Render set the Dockerfile path to apps/api/Dockerfile and the
# build context (root directory) to the repository root.
FROM python:3.14-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1 \
    PYTHONPATH=/app \
    TEMPLATES_PATH=/app/data/templates/sms.json

WORKDIR /app

# Dependencies first, so a code change does not reinstall them. A stub package
# satisfies the build, then the project itself is removed again: the real code
# is copied below and imported from /app, never from site-packages.
COPY apps/api/pyproject.toml ./
RUN mkdir app && touch app/__init__.py \
    && pip install . \
    && pip uninstall -y kafeneio-api \
    && rm -rf app build *.egg-info

COPY apps/api/app ./app
COPY apps/api/alembic.ini ./
COPY apps/api/migrations ./migrations
COPY data ./data

# Non-root. .storage is the local-disk fallback used only when S3_ENDPOINT is unset.
RUN useradd --system --uid 10001 --no-create-home kafeneio \
    && mkdir -p /app/.storage \
    && chown kafeneio /app/.storage
USER kafeneio

EXPOSE 8000

# Migrations are not run here: run `alembic upgrade head` as the owner role
# (MIGRATION_DATABASE_URL) in a release step.
# Behind a proxy set FORWARDED_ALLOW_IPS to the proxy's address, or the per-IP
# OTP rate limit will count the proxy instead of the client.
CMD ["sh", "-c", "exec uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000} --proxy-headers"]
