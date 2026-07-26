"use client";

import { FormEvent, useState } from "react";

export default function Home() {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("登录信息已提交，正在为你进入工作台…");
  }

  return (
    <main className="login-shell">
      <section className="brand-panel" aria-label="产品介绍">
        <div className="brand-mark" aria-label="Luma 首页">
          <span className="brand-symbol">L</span>
          <span>Luma</span>
        </div>

        <div className="brand-copy">
          <p className="eyebrow">让灵感有迹可循</p>
          <h1>
            把每一天，
            <br />
            变成作品。
          </h1>
          <p className="brand-description">
            一个安静、清晰的创作空间。记录想法，整理项目，
            和优秀的人一起把好点子变成现实。
          </p>
        </div>

        <div className="quote-card">
          <p>“Luma 让团队终于拥有了一个真正愿意每天打开的工作空间。”</p>
          <div className="quote-author">
            <span className="avatar">乔</span>
            <span>
              <strong>乔安</strong>
              <small>野屿设计 · 创意总监</small>
            </span>
          </div>
        </div>
      </section>

      <section className="form-panel">
        <div className="mobile-brand">
          <span className="brand-symbol">L</span>
          <span>Luma</span>
        </div>

        <div className="form-wrap">
          <header className="form-heading">
            <p className="step-label">欢迎回来</p>
            <h2>登录你的账户</h2>
            <p>继续管理项目、想法与团队协作。</p>
          </header>

          <div className="social-row">
            <button className="social-button" type="button">
              <span className="google-icon">G</span>
              Google
            </button>
            <button className="social-button" type="button">
              <span className="apple-icon">●</span>
              Apple
            </button>
          </div>

          <div className="divider">
            <span>或使用邮箱登录</span>
          </div>

          <form onSubmit={handleSubmit}>
            <label htmlFor="email">邮箱地址</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="name@company.com"
              autoComplete="email"
              required
            />

            <div className="password-label">
              <label htmlFor="password">密码</label>
              <a href="#forgot">忘记密码？</a>
            </div>
            <div className="password-field">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="输入你的密码"
                autoComplete="current-password"
                minLength={6}
                required
              />
              <button
                className="password-toggle"
                type="button"
                aria-label={showPassword ? "隐藏密码" : "显示密码"}
                onClick={() => setShowPassword((current) => !current)}
              >
                {showPassword ? "隐藏" : "显示"}
              </button>
            </div>

            <label className="remember-row">
              <input type="checkbox" name="remember" />
              <span>在这台设备上保持登录</span>
            </label>

            <button className="submit-button" type="submit">
              登录
              <span aria-hidden="true">→</span>
            </button>

            <p className="status-message" role="status" aria-live="polite">
              {message}
            </p>
          </form>

          <p className="signup-copy">
            还没有账户？ <a href="#signup">免费注册</a>
          </p>
        </div>

        <footer>
          <span>© 2026 Luma</span>
          <nav aria-label="页脚链接">
            <a href="#privacy">隐私</a>
            <a href="#terms">条款</a>
            <a href="#help">帮助</a>
          </nav>
        </footer>
      </section>
    </main>
  );
}
