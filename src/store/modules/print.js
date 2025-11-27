const print = {
  state: {
    form: {},
    pagination: {
      total: 0,
      current: 1
    }
  },

  mutations: {
    SET_FORM: (state, form) => {
      state.form = { ...form }
    },
    SET_PAGINATION: (state, { total, current } = {}) => {
      state.pagination = { total, current }
    },
    SET_PAGINATION_TOTAL: (state, total) => {
      state.pagination = { ...state.pagination, total }
    },
    SET_PAGINATION_CURRENT: (state, current) => {
      state.pagination = { ...state.pagination, current }
    }
  }
}

export default print
