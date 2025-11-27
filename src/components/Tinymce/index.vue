<template>
  <div class="tinymce">
    <editor id="tinymce" v-model="tinymceHtml" :init="init"/>
  </div>
</template>
<script>
import tinymce from 'tinymce/tinymce'
import 'tinymce/themes/modern/theme'
import Editor from '@tinymce/tinymce-vue'
import 'tinymce/plugins/image'
import 'tinymce/plugins/link'
import 'tinymce/plugins/hr'
import 'tinymce/plugins/code'
import 'tinymce/plugins/table'
import 'tinymce/plugins/lists'
import 'tinymce/plugins/contextmenu'
import 'tinymce/plugins/wordcount'
import 'tinymce/plugins/colorpicker'
import 'tinymce/plugins/textcolor'
const baseUrl = process.env.BASE_URL
export default {
  name: 'Tinymce',
  components: { Editor },
  props: {
    value: String,
  },
  data () {
    return {
      // tinymceHtml: '请输入内容',
      editorKey: '',
      init: {
        language_url: baseUrl + 'static/tinymce/zh_CN.js',
        language: 'zh_CN',
        skin_url: baseUrl + 'static/tinymce/skins/lightgray',
        height: 200,
        plugins: 'link lists image code table colorpicker textcolor wordcount contextmenu hr',
        toolbar:
          'bold italic underline strikethrough | fontsizeselect | forecolor backcolor | alignleft aligncenter alignright alignjustify | bullist numlist | outdent indent blockquote | undo redo | link unlink | image code | removeformat hr',
        branding: false
      }
    }
  },
  computed: {
    tinymceHtml: {
      get () {
        return this.value
      },
      set (v) {
        this.$emit('input', v)
      }
    }
  },
  // watch: {
  //   tinymceHtml: function (v) {
  //     this.$emit('input', v)
  //   }
  // },
  created () {
    // console.log('xxxx', this.value)
    // this.tinymceHtml = this.value || '请输入内容'
  },
  mounted () {
    tinymce.init({})
  },
}
</script>
