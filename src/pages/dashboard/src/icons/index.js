/*
    <svg
      class="n-back-button__form-icon"
      aria-hidden="true"
      :style="{ color: formInfo.formType === '0' ? '#0d8eff' : '#ffa01b' }"
    >
      <use :xlink:href="'#' + formInfo.icon"></use>
    </svg>
*/

const req = require.context('./menu', true, /\.svg$/);
const requireAll = (requireContext) => requireContext.keys().map(requireContext);
requireAll(req);