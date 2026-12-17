<template>
  <p class="text-center demonstration">normal vertical layout</p>
  <y-carousel height="200px" direction="vertical" :autoplay="false">
    <y-carousel-item v-for="item in 4" :key="item">
      <h3 text="2xl" justify="center">{{ item }}</h3>
    </y-carousel-item>
  </y-carousel>
  <p class="text-center demonstration">card vertical layout</p>
  <y-carousel height="400px" direction="vertical" type="card" :autoplay="false">
    <y-carousel-item v-for="item in 4" :key="item">
      <h3 text="2xl" justify="center">{{ item }}</h3>
    </y-carousel-item>
  </y-carousel>
</template>

<style scoped>
.y-carousel__item h3 {
  color: #475669;
  opacity: 0.75;
  line-height: 200px;
  margin: 0;
  text-align: center;
}

.y-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.y-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}
</style>
