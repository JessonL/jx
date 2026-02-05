import localforage from 'localforage';

export const getLocalforage = ({ namespace = 'hussar' }) => {
  return localforage.createInstance({
    name: `${namespace}-filter`,
    storeName: `${namespace}-filter-table`
  });
};

export const clearFilterData = (config = {}) => {
  return getLocalforage(config).clear();
};
