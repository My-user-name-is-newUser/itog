import { Component } from '../core/Component';

export class List extends Component {
  setup() {
    this.$rootElement = document.createElement('div');
    this.$rootElement.className = 'donates-container';

    const divTitleDonates = document.createElement('h2');
    divTitleDonates.className = 'donates-container__title';
    divTitleDonates.textContent = 'Список донатов';

    const divContentDonates = document.createElement('div');
    divContentDonates.className = 'donates-container__donates';

    this.$listContainer = divContentDonates;
    this.$rootElement.append(divTitleDonates, divContentDonates);
  };

  addItem(item) {
    this.$listContainer.appendChild(item.$rootElement);
  };
  removeItem(item) {
    this.$listContainer.removeChild(item.$rootElement);
  }
};