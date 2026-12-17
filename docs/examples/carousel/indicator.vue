<template>
  <y-carousel indicator-position="outside">
    <y-carousel-item v-for="item in 4" :key="item">
      <h3 text="2xl" justify="center">{{ item }}</h3>
    </y-carousel-item>
  </y-carousel>
</template>

<style scoped>
.y-carousel__item h3 {
  display: flex;
  color: #475669;
  opacity: 0.75;
  line-height: 300px;
  margin: 0;
}

.y-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.y-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}
</style>
