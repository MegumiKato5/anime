module.exports = {

  lintOnSave: false,

  devServer: {
    port: 8088,
    open: true,
    proxy: {
    
  
    }
  },

  css: {
    loaderOptions: {
      less: {
        javascriptEnabled: true
      }
    }
  }
}