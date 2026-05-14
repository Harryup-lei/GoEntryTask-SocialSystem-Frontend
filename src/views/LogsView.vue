<script setup lang="ts">
const logs = [
  { time: '09:42:11', level: 'INFO', message: '分发器完成 12 个任务节点的健康检查' },
  { time: '09:38:40', level: 'WARN', message: '支付回调出现 1.8 秒延迟，已触发重试' },
  { time: '09:34:06', level: 'INFO', message: '夜间归档已写入对象存储，大小 38.4 GB' },
  { time: '09:22:19', level: 'ERROR', message: '短信网关超时，系统切换到备用通道' },
]
</script>

<template>
  <div class="page">
    <section class="section-toolbar">
      <div>
        <div class="surface-card__title">日志中心</div>
        <div class="surface-card__sub">偏运维视角的错误、告警和运行记录</div>
      </div>
      <div class="section-toolbar__group">
        <el-tag effect="light" type="success">在线采集</el-tag>
        <el-tag effect="light" type="warning">告警 2 条</el-tag>
      </div>
    </section>

    <section class="section-grid">
      <el-card class="surface-card" shadow="never">
        <div class="surface-card__head">
          <div>
            <div class="surface-card__title">实时日志流</div>
            <div class="surface-card__sub">保留关键信息，方便快速定位问题</div>
          </div>
        </div>

        <div class="list-stack">
          <div v-for="item in logs" :key="`${item.time}-${item.message}`" class="list-item">
            <div class="list-item__row">
              <div class="chip-row">
                <el-tag size="small" type="info" effect="light" class="mono">{{ item.time }}</el-tag>
                <el-tag
                  size="small"
                  :type="item.level === 'ERROR' ? 'danger' : item.level === 'WARN' ? 'warning' : 'success'"
                >
                  {{ item.level }}
                </el-tag>
              </div>
              <span class="list-item__meta">节点 / gateway-02</span>
            </div>
            <div class="list-item__name">{{ item.message }}</div>
          </div>
        </div>
      </el-card>

      <el-card class="surface-card" shadow="never">
        <div class="surface-card__head">
          <div>
            <div class="surface-card__title">排障指引</div>
            <div class="surface-card__sub">遇到异常时优先检查链路和重试状态</div>
          </div>
        </div>

        <div class="hint-box">
          <div class="hint-box__title">建议步骤</div>
          <div class="hint-box__text">
            1. 确认最近一次发布是否影响到网关节点。
            2. 检查外部依赖返回码和超时配置。
            3. 结合任务中心的重试记录定位具体批次。
          </div>
        </div>

        <pre
          class="list-item mono"
          style="margin-top: 14px; white-space: pre-wrap; word-break: break-word"
        >[gateway-02] request_id=9d2f...
retry=2 timeout=1800ms
route=/api/sms/send
status=degraded</pre>
      </el-card>
    </section>
  </div>
</template>
