module.exports = function (grunt){
grunt.initConfig({
   sass: {
    dist: {
      files: {
	"./views/css/style.css":"./views/scss/*.scss"
      }
    }
  }
});
 
grunt.loadNpmTasks('grunt-contrib-sass');
 
grunt.registerTask('default', ['sass']);
};
