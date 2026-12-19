FROM php:8.2-apache

# Instalar dependencias del sistema

RUN apt-get update && apt-get install -y \
    git \
    unzip \
    libzip-dev \
    libonig-dev \
    && docker-php-ext-install pdo_mysql mbstring zip \
    && a2enmod rewrite


# Instalar Composer
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# Configurar Apache para utilizar la carpeta public de Laravel
ENV APACHE_DOCUMENT_ROOT=/var/www/html/public

RUN sed -ri -e 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' \
    /etc/apache2/sites-available/*.conf \
    /etc/apache2/apache2.conf

RUN sed -ri 's/AllowOverride None/AllowOverride All/g' \
    /etc/apache2/apache2.conf

# Directorio de trabajo
WORKDIR /var/www/html

# Copiar archivos de Composer
COPY composer.json composer.lock ./

# Instalar dependencias sin ejecutar scripts todavía
RUN composer install --no-interaction --prefer-dist --optimize-autoloader --no-scripts

# Copiar el resto del proyecto
COPY . .

# Ejecutar los scripts de Composer con Laravel ya copiado
RUN composer dump-autoload --optimize

# Permisos de Laravel
RUN chown -R www-data:www-data storage bootstrap/cache

EXPOSE 80

CMD ["apache2-foreground"]
