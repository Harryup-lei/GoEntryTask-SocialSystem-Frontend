<template>
  <div class="auth-shell">
    <div class="auth-shell__art">
      <div class="auth-brand">
        <div class="auth-brand__mark">GE</div>
        <div>
          <div class="auth-brand__name">GoEntryTask Social</div>
          <div class="auth-brand__sub">People, updates, and relationships in one place.</div>
        </div>
      </div>

      <div class="auth-copy">
        <div class="eyebrow">社交系统</div>
        <h1>连接用户，关注动态，发现新的关系链路</h1>
        <p>
          这个前端已经从后台管理台重构为社交系统，登录、注册、邮箱验证、关注和用户发现都直接对接后端接口。
        </p>
      </div>
    </div>

    <div class="auth-shell__panel">
      <router-view />
    </div>
  </div>
</template>

