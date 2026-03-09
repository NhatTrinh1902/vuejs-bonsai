<template>
<div id="app" class="app-layout">
    <div>
        <Header></Header>
        <!-- <Home/> -->
    </div>

    <div class="main-content">
      <router-view :key="$route.fullPath"/>
    </div>

    <Footer/>
</div>
</template>

<script>

// import vafo
import Header from './components/HeaderCom.vue'
import Footer from './components/FooterCom.vue'
// import Home from './components/HomeComponent.vue'
export default {
  name: 'App',
  components: {
   
    Header,
    Footer,
    // Home
  }
}
</script>

<style scoped>
footer {
  padding: 8px 24px;
  font-size: 14px;

  text-align: left;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;      
}
</style>