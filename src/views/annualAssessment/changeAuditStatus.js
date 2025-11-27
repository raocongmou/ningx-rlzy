import Vue from 'vue';
export default function(getRes,getResStatus,info,status) {
  const data = getRes.data;
  Object.keys(data).forEach(item => {
    if (item === status) {
      Vue.set(
        info,
        item,
        getResStatus
      );
    }
  })
}