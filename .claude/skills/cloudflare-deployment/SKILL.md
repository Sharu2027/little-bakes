---
name: cloudflare-deployment
description: Secure public access via Cloudflare Tunnel for Little Bakes services.
---

# Cloudflare Deployment & Tunnel Standards (Little Bakes)

## Purpose
Enable secure, firewalled public access to the local/edge K3s cluster for Little Bakes using Cloudflare Tunnel (`cloudflared`), eliminating the need for open firewall ports or complex DDNS configurations.

## Technical Standards
- **Access Method**: `cloudflared` (Cloudflare Tunnel).
- **Network**: Cloudflare Global Network.
- **TLS/Security**: Automatic HTTPS certificate management provided by Cloudflare.

## Implementation Guidelines
- **Configuration**: Run `cloudflared` as a sidecar container or a deployment within the K3s cluster.
- **Traffic Routing**: Map Cloudflare tunnels to the Traefik ingress service port on the cluster.
- **Zero Trust Policies**: Implement Cloudflare Access policies to restrict admin portal access to authorized email addresses/identities only.

## Coding Best Practices
- Keep tunnel configuration environment-specific (staging vs production).
- Use local environment variables for the tunnel connection token (do not bake tokens into images).
- Configure DNS records to point to the secure tunnel origin.

## Security Requirements
- Enable Cloudflare WAF (Web Application Firewall) to protect against common web attacks.
- Use Cloudflare's DDoS protection.
- Ensure strict identity verification for the admin panel access.

## Testing Requirements
- Verification of tunnel health via Cloudflare Zero Trust Dashboard.
- HTTPS termination verification.

## When Claude Should Activate
Claude should activate this skill whenever configuring Cloudflare Tunnel settings, setting up Cloudflare Access policies, or troubleshooting network connectivity to the Little Bakes application.
