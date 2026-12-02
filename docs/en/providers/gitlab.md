# GitLab Free Tier Guide (GitLab.com Free)

> [中文](../../zh/providers/gitlab.md) | **English**

[GitLab](https://about.gitlab.com/) is an all-in-one DevSecOps platform integrating Git code hosting, CI/CD pipelines, a Container Registry, package registries, and static site hosting (GitLab Pages) in a single interface.

> **Notes**
> - Official Pricing & Docs: [GitLab Pricing](https://about.gitlab.com/pricing/) · [CI/CD Compute Minutes Docs](https://docs.gitlab.com/ci/pipelines/compute_minutes/)
> - Individuals and small teams (≤ 5 users) can use GitLab.com cloud hosting for free, or download GitLab CE (Community Edition) for full self-hosting.

---

## 1. GitLab.com Free Plan Quota Breakdown

| Service / Category | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Repositories & Team Size** | Unlimited public and private repositories; up to **5 users** per private top-level group | [Pricing Comparison](https://about.gitlab.com/pricing/) |
| **Project Storage** | **10 GiB** per project (including Git repository, LFS, artifacts, and container images) | [Storage Limits Docs](https://docs.gitlab.com/user/storage_usage_quotas/) |
| **[GitLab CI/CD](https://docs.gitlab.com/ci/)** | **400 compute minutes/month** on hosted Shared Runners (**completely free and unlimited on Self-Hosted Runners**) | [Compute Minutes Guide](https://docs.gitlab.com/ci/pipelines/compute_minutes/) |
| **[GitLab Pages](https://docs.gitlab.com/user/project/pages/)** | Static site hosting with free Let's Encrypt HTTPS certificates for both public and private projects | [Pages Docs](https://docs.gitlab.com/user/project/pages/) |
| **[Container Registry](https://docs.gitlab.com/user/packages/container_registry/)** | Built-in private/public Docker container registry (counts toward the 10 GiB per-project storage quota) | [Container Registry Docs](https://docs.gitlab.com/user/packages/container_registry/) |

---

## 2. Important Notes

1. **Attach a Self-Hosted Runner for Unlimited CI**: Compared to GitHub Actions' 2,000 minutes/month for private repos, GitLab's hosted runners only offer 400 free minutes/month. However, registering an idle VPS (such as [Oracle Cloud](./oracle.md)) as a GitLab Self-Hosted Runner unlocks **unlimited free CI runs**.
2. **Anti-Abuse Verification**: When using GitLab.com hosted shared runners for the first time, credit card or phone verification may be required (strictly for crypto-mining abuse prevention, with no charges).
