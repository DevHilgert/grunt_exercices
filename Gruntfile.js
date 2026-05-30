module.exports = function(grunt) {
    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),

        // Tarefa 2: Compilação do LESS
        less: {
            development: {
                files: {
                    // O arquivo de destino (CSS) : O arquivo de origem (LESS)
                    'build/css/main.css': 'src/less/main.less' 
                }
            }
        },

        // Tarefa 3: Compressão do JavaScript
        uglify: {
            target: {
                files: {
                    // O arquivo de destino (JS minificado) : O arquivo de origem (JS normal)
                    'build/js/main.min.js': 'src/js/main.js'
                }
            }
        }
    });

    // Carregando os plugins do Grunt que instalamos
    grunt.loadNpmTasks('grunt-contrib-less');
    grunt.loadNpmTasks('grunt-contrib-uglify');

    // Registrando a tarefa padrão
    // Ao digitar apenas "grunt" no terminal, ele vai rodar o less e o uglify na sequência
    grunt.registerTask('default', ['less', 'uglify']);
};