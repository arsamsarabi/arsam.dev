terraform {
  required_providers {
    vercel = {
      source  = "vercel/vercel"
      version = "~> 1.13.0"
    }
  }
}

locals {
  project_name        = "arsam-dev"
  git_repository_type = "github"
  git_repository_repo = "arsamsarabi/arsam.dev"
  # Trunk-based development: main is the only long-lived branch and every
  # merge to main deploys to production.
  git_repository_production_branch = "main"
  git_repository_demo_branch       = "main"
  prod_url                         = "arsam.dev"
  demo_url                         = "demo.arsam.dev"
}

# ---------------------------------------------------------------
# Vercel
# ---------------------------------------------------------------
provider "vercel" {
  api_token = var.vercel_api_token
  team      = var.vercel_team_id
}

# --- Project: checkout
resource "vercel_project" "arsamdev" {
  name                                              = local.project_name
  automatically_expose_system_environment_variables = true
  framework                                         = "nextjs"
  team_id                                           = var.vercel_team_id
  git_repository = {
    type              = local.git_repository_type
    repo              = local.git_repository_repo
    production_branch = local.git_repository_production_branch
  }
}

# --- Domains
resource "vercel_project_domain" "prod_domain" {
  project_id = vercel_project.arsamdev.id
  domain     = local.prod_url
}

resource "vercel_project_domain" "demo_domain" {
  project_id = vercel_project.arsamdev.id
  domain     = local.demo_url
  git_branch = local.git_repository_demo_branch
}

resource "vercel_shared_environment_variable" "GA4_ID" {
  key         = "GA4_ID"
  value       = var.ga4_id
  target      = ["production"]
  project_ids = [vercel_project.arsamdev.id]
}
