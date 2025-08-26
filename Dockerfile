# Usar la imagen base oficial de AWS para Node.js 20
FROM public.ecr.aws/lambda/nodejs:22-x86_64

RUN dnf install -y atk cups-libs gtk3 libXcomposite alsa-lib libXcursor libXdamage libXext libXi libXrandr libXScrnSaver nss fontconfig \
    xorg-x11-server-Xvfb dbus-glib libXScrnSaver libxshmfence xdg-utils

ENV PUPPETEER_EXECUTABLE_PATH="/opt/chrome/linux-137.0.7151.70/chrome-linux64/chrome"
ENV FONTCONFIG_PATH="/etc/fonts"
ENV PUPPETEER_CACHE_DIR="/tmp/.cache/puppeteer"
ENV DISPLAY=:99

RUN npx --yes @puppeteer/browsers install chrome@137.0.7151.70 --path /opt && \
    chmod -R 755 /opt/chrome

# Your application
WORKDIR ${LAMBDA_TASK_ROOT}

COPY ./package.json ./
COPY ./dist ./
RUN npm install --omit=dev

CMD ["handler.handler"]