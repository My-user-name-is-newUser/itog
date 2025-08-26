import { Component } from '../core/Component';
import { getTodayDate } from "../core/date";

export class ListItem extends Component {
  setup(props) {
    this.state = {
      id: Date.now(),
      data: new Date(),
      amount: props.amount,
    };

    this.$rootElement = document.createElement('div');
    this.$rootElement.id = this.state.id;
    this.$rootElement.className = 'donate-item';
    const buttonDelete = document.createElement("button");
    buttonDelete.className = 'delete-button';
    buttonDelete.textContent = 'Удалить';
    this.$buttonDelete = buttonDelete;
    this.$buttonDelete.addEventListener('click', (event) => {
      event.preventDefault();
      props.onDelete(this.state.id)
    });

    this.$rootElement.innerHTML = `${getTodayDate(this.state.data)} - $<b>${this.state.amount}</b>`;
    this.$rootElement.appendChild(buttonDelete);

  };
};
