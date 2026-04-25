<template>
  <div>
    <title>用户登录</title>
      <!--登录界面-->
    <h2>用户登录</h2>
    <!--登录界面表单-->
    <form >
    <div>
      <label>用户名</label>
      <input type="text">
    </div>
    <div>
      <label>密码</label>
    <input type="password">
    </div>
    <div>
      <button></button> 
    </div>
    </form>
  </div>
</template>

<script>
// @ is an alias to /src
import HelloWorld from "@/components/HelloWorld.vue";

export default {
  name: "HomeView",
  components: {
    HelloWorld,
  },
};
</script>
<style scoped>
</style>
