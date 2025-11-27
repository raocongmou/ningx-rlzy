let mapList = []
function importAll (r) {
  r.keys().forEach(key => {
    mapList = mapList.concat(r(key))
  })
}
// https://webpack.js.org/guides/dependency-management/#requirecontext
// importAll(require.context('./modules/', true, /\.json$/))
importAll(require.context('./test/', true, /\.json$/))
export default mapList
