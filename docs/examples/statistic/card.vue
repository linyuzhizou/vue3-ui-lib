<template>
  <y-row :gutter="16">
    <y-col :xs="24" :sm="12" :md="8" class="mb-4">
      <div class="statistic-card">
        <y-statistic :value="98500">
          <template #title>
            <div style="display: inline-flex; align-items: center">
              Daily active users
              <y-tooltip effect="dark" content="Number of users who logged into the product in one day" placement="top">
                <y-icon style="margin-left: 4px" :size="12">
                  <Warning />
                </y-icon>
              </y-tooltip>
            </div>
          </template>
        </y-statistic>
        <div class="statistic-footer">
          <div class="footer-item">
            <span>than yesterday</span>
            <span class="green">
              24%
              <y-icon>
                <CaretTop />
              </y-icon>
            </span>
          </div>
        </div>
      </div>
    </y-col>
    <y-col :xs="24" :sm="12" :md="8" class="mb-4">
      <div class="statistic-card">
        <y-statistic :value="693700">
          <template #title>
            <div style="display: inline-flex; align-items: center">
              Monthly Active Users
              <y-tooltip effect="dark" content="Number of users who logged into the product in one month"
                placement="top">
                <y-icon style="margin-left: 4px" :size="12">
                  <Warning />
                </y-icon>
              </y-tooltip>
            </div>
          </template>
        </y-statistic>
        <div class="statistic-footer">
          <div class="footer-item">
            <span>month on month</span>
            <span class="red">
              12%
              <y-icon>
                <CaretBottom />
              </y-icon>
            </span>
          </div>
        </div>
      </div>
    </y-col>
    <y-col :xs="24" :sm="12" :md="8" class="mb-4">
      <div class="statistic-card">
        <y-statistic :value="72000" title="New transactions today">
          <template #title>
            <div style="display: inline-flex; align-items: center">
              New transactions today
            </div>
          </template>
        </y-statistic>
        <div class="statistic-footer">
          <div class="footer-item">
            <span>than yesterday</span>
            <span class="green">
              16%
              <y-icon>
                <CaretTop />
              </y-icon>
            </span>
          </div>
          <div class="footer-item">
            <y-icon :size="14">
              <ArrowRight />
            </y-icon>
          </div>
        </div>
      </div>
    </y-col>
  </y-row>
</template>

<script lang="ts" setup>
import {
  ArrowRight,
  CaretBottom,
  CaretTop,
  Warning,
} from '@/index.ts'
</script>

<style scoped>
:global(h2#card-usage ~ .example .example-showcase) {
  background-color: var(--y-fill-color) !important;
}

.y-statistic {
  --y-statistic-content-font-size: 28px;
}

.statistic-card {
  height: 100%;
  padding: 20px;
  border-radius: 4px;
  background-color: var(--y-bg-color-overlay);
}

.statistic-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  font-size: 12px;
  color: var(--y-text-color-regular);
  margin-top: 16px;
}

.statistic-footer .footer-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.statistic-footer .footer-item span:last-child {
  display: inline-flex;
  align-items: center;
  margin-left: 4px;
}

.green {
  color: var(--y-color-success);
}

.red {
  color: var(--y-color-error);
}
</style>