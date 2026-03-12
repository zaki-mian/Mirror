#!/bin/bash
# Generate RSA Key Pair for JWT RS256

mkdir -p certs

# Generate Private Key
openssl genrsa -out certs/private.pem 2048

# Generate Public Key
openssl rsa -in certs/private.pem -outform PEM -pubout -out certs/public.pem

# Read keys into variables (for .env or output)
PRIVATE_KEY=$(cat certs/private.pem | awk 'NF {sub(/\r/, ""); printf "%s\\n",$0;}')
PUBLIC_KEY=$(cat certs/public.pem | awk 'NF {sub(/\r/, ""); printf "%s\\n",$0;}')

echo ""
echo "Keys generated in ./certs/"
echo ""
echo "COPY TO .env:"
echo "JWT_PRIVATE_KEY=\"$PRIVATE_KEY\""
echo "JWT_PUBLIC_KEY=\"$PUBLIC_KEY\""
