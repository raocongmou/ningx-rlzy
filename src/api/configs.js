import axios from 'axios'

const configsUrl = process.env.BASE_URL + 'configs.json'

export default function () {
  return axios.get(configsUrl)
}
