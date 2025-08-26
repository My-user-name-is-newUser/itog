import { Component } from '../core/Component';

export class Form extends Component {
  get isValue() {
    if(this.state.amount >= 1 && this.state.amount <= 100) {
      return true;
    } else {
      return false;
    }
  };

  setup(props) {
    this.state = {
      amount: '',
    };

    this.$rootElement = document.createElement('form');
    this.$rootElement.className = 'donate-form';

    const label = document.createElement('label');
    label.className = 'donate-form__input-label';
    label.textContent = 'Введите сумму в $';

    const input = document.createElement('input');
    input.className = 'donate-form__donate-input';
    input.name = 'amount';
    input.type = 'number';
    input.placeholder = 'Ваш донат от 1$ до 100$';
    input.required = true;
    this.$input = input;
    this.$input.addEventListener('input', this.handleInput.bind(this));

    const button = document.createElement('button');
    button.className = 'donate-form__submit-button';
    button.type = 'submit';
    button.textContent = 'Задонатить';
    button.disabled = true;
    this.$button = button;
    this.$button.addEventListener('click', this.handleSubmit.bind(this));

    this.$rootElement.append(label, input, button);
  };

  handleInput(event) {
    event.preventDefault();
    this.state.amount = event.target.value;

    if (this.isValue) {
      document.querySelector('.donate-form__submit-button').disabled = false;
    } else {
      document.querySelector('.donate-form__submit-button').disabled = true;
    }
  };

  handleSubmit(event) {
    event.preventDefault();
    if (this.isValue) {
      this.state.amount = event.target.parentElement.children[1].value;
      this.props.onSubmit(+this.state.amount);
      this.$input.value = '';
    }
  };
};
