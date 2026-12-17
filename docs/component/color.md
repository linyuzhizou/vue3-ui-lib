

# 色彩

Element Plus 使用特定的调色板来指定颜色，为您构建的产品提供一致的外观和感觉。

<style lang="scss">
.demo-color-box {
  position: relative;
  border-radius: 4px;
  padding: 20px;
  margin: 8px 0;
  height: 112px;
  box-sizing: border-box;
  color: var(--y-color-white);
  font-size: 14px;

  .bg-color-sub {
    width: 100%;
    height: 40px;
    left: 0;
    bottom: 0;
    position: absolute;

    .bg-blue-sub-item {
      height: 100%;
      display: inline-block;

      &:first-child {
        border-radius: 0 0 0 var(--y-border-radius-base);
      }
    }

    .bg-secondary-sub-item {
      height: 100%;
      display: inline-block;
      &:first-child {
        border-radius: 0 0 0 var(--y-border-radius-base);
      }
    }
  }

  .value {
    margin-top: 2px;
  }
}

.demo-color-box-lite {
  color: var(--y-text-color-primary);
}
</style>

## 主色

Element Plus 的主色是明亮且友好的蓝色。

<!-- Do not touch -->
<ClientOnly>
  <MainColor />
</ClientOnly>

## 辅助色

除了主色外，您还需要在不同场景中使用不同的场景色（例如，危险色表示危险操作）

<!-- Do not touch -->
<ClientOnly>
  <SecondaryColors />
</ClientOnly>

## 中性色

中性色用于文本、背景和边框颜色。您可以使用不同的中性色来表示层级结构。

<!-- Do not touch -->
<ClientOnly>
  <NeutralColor />
</ClientOnly>
