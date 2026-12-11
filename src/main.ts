/* eslint-disable vue/multi-word-component-names */
/* eslint-disable vue/no-reserved-component-names */

/*
 * I have noticed that there are malicious individuals who steal our website content and add malicious code to collect user location and send back to the their own server.
 * To protect against such actions, we will implement a mechanism to verify the host when the webpage is being loaded, and if necessary, redirect users to the appropriate website when they access the proxy site.
 * Please be aware that you are solely permitted to distribute this project under the "AGPL-3.0" license.
 * If you have adhered to the terms of this license, you are welcome to make modifications to this section as needed.
 */
if (
  !window.location.hostname.endsWith('spin-wheel.click') &&
  window.location.hostname !== 'localhost'
) {
  window.location.href =
    'https://unfair.spin-wheel.click' + window.location.pathname + window.location.search;
}

import { createApp } from 'vue';
import App from '@/App.vue';
import PrimeVue, { type PrimeVueConfiguration } from 'openvue/config';
import { useTheme } from '@openvue/themes';
import bootstrap4DarkBlue from '@/assets/theme/bootstrap4-dark-blue';
import PouchDBFind from 'pouchdb-find';
import PouchDB from 'pouchdb-browser';

import InputText from 'openvue/inputtext';
import InputGroup from 'openvue/inputgroup';
import IconField from 'openvue/iconfield';
import InputIcon from 'openvue/inputicon';
import InputNumber from 'openvue/inputnumber';
import Button from 'openvue/button';
import Select from 'openvue/select';
import ConfirmPopup from 'openvue/confirmpopup';
import ConfirmationService from 'openvue/confirmationservice';
import Divider from 'openvue/divider';
import Tooltip from 'openvue/tooltip';
import Drawer from 'openvue/drawer';
import ScrollPanel from 'openvue/scrollpanel';
import Tabs from 'openvue/tabs';
import Tab from 'openvue/tab';
import TabPanels from 'openvue/tabpanels';
import TabPanel from 'openvue/tabpanel';
import TabList from 'openvue/tablist';
import Slider from 'openvue/slider';
import Dialog from 'openvue/dialog';
import DynamicDialog from 'openvue/dynamicdialog';
import DialogService from 'openvue/dialogservice';
import Ripple from 'openvue/ripple';
import FocusTrap from 'openvue/focustrap';
import ToggleButton from 'openvue/togglebutton';
import Textarea from 'openvue/textarea';
import Toast from 'openvue/toast';
import ToastService from 'openvue/toastservice';
import FileUpload from 'openvue/fileupload';

//theme
// PrimeVue 4 (which OpenVue forks) dropped the precompiled `bootstrap4-dark-blue` stylesheet this app was
// designed against, so it is rebuilt as a token preset. See the preset for details.
useTheme({
  preset: bootstrap4DarkBlue,
  options: { darkModeSelector: '.dark' }
});
document.documentElement.classList.add('dark');
import '@openvue/openicons/openicons.css';
import 'primeflex/primeflex.scss';
import 'shareon/css';
import '@/assets/app.scss';
import '@/assets/OBS.scss';
if (navigator.userAgent.indexOf('OBS') !== -1) {
  document.body.classList.add('obs');
}

import SpinWheel from '@/components/SpinWheel.vue';
import ItemInputGroup from '@/components/sidebar-panel/ItemInputGroup.vue';
import SidebarPanel from '@/components/sidebar-panel/SidebarPanel.vue';
import CongratulationDialog from '@/components/CongratulationDialog.vue';
import Footer from '@/components/Footer.vue';
import ShareLink from '@/components/ShareLink.vue';
import { ItemService } from '@/services/ItemService';
import { SidebarService } from '@/services/SidebarService';
import { SettingService } from '@/services/SettingService';

const app = createApp(App);
const primevueConfig: PrimeVueConfiguration = {
  ripple: true,
  theme: {
    preset: bootstrap4DarkBlue,
    options: { darkModeSelector: '.dark' }
  },
  pt: {
    tabPanel: {
      headerTitle: {
        style: {
          fontWeight: '400'
        }
      }
    }
  },
  ptOptions: {
    mergeProps: true
  }
};
app.use(PrimeVue, primevueConfig);
app.use(ConfirmationService);

// PouchDB
// https://pouchdb.com/guides/databases.html
PouchDB.plugin(PouchDBFind);

const settingService = new SettingService();
await settingService.init();
app.provide('SettingService', settingService);

const itemService = new ItemService();
await itemService.init();
app.provide('ItemService', itemService);

const sidebarService = new SidebarService();
app.provide('SidebarService', sidebarService);

app.component('Button', Button);
app.component('InputText', InputText);
app.component('InputGroup', InputGroup);
app.component('IconField', IconField);
app.component('InputIcon', InputIcon);
app.component('InputNumber', InputNumber);
app.component('ConfirmPopup', ConfirmPopup);
app.component('Select', Select);
app.component('Divider', Divider);
app.component('Drawer', Drawer);
app.component('ScrollPanel', ScrollPanel);
app.directive('tooltip', Tooltip);
app.component('Tabs', Tabs);
app.component('Tab', Tab);
app.component('TabPanels', TabPanels);
app.component('TabPanel', TabPanel);
app.component('TabList', TabList);
app.component('Slider', Slider);
app.component('Dialog', Dialog);
app.component('DynamicDialog', DynamicDialog);
app.use(DialogService);
app.directive('ripple', Ripple);
app.directive('focustrap', FocusTrap);
app.component('ToggleButton', ToggleButton);
app.component('Textarea', Textarea);
app.component('Toast', Toast);
app.use(ToastService);
app.component('FileUpload', FileUpload);

app.component('SpinWheel', SpinWheel);
app.component('ItemInputGroup', ItemInputGroup);
app.component('SidebarPanel', SidebarPanel);
app.component('CongratulationDialog', CongratulationDialog);
app.component('Footer', Footer);
app.component('ShareLink', ShareLink);

app.mount('#app');
