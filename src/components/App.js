import { Component } from '../core/Component';
import { Form } from './Form';
import { List } from './List';
import { ListItem } from './ListItem';

export class App extends Component {
  setup(props) {
    this.state = {
      total: 0,
      donates: []
    };

    this.$rootElement = document.createElement('div');
    this.$rootElement.className = 'app';

    const appTitleH1 = document.createElement('h1');
    appTitleH1.className = 'total-amount';
    appTitleH1.textContent = 'Итого: $';

    const appTextSpan = document.createElement('span');
    appTextSpan.textContent = this.state.total;
    appTitleH1.appendChild(appTextSpan);
    this.$total = appTextSpan;

    this.$rootElement.appendChild(appTitleH1);
    
    const donateForm = new Form({
      onSubmit: this.onItemCreate.bind(this)
    });
    this.$rootElement.appendChild(donateForm.$rootElement);
    const donateList = new List();
    this.donateList = donateList;
    this.$rootElement.appendChild(donateList.$rootElement);
  };
  
  onItemCreate(amount) {
    this.state.total += amount;
    this.$total.textContent = this.state.total;
    const item = new ListItem({
      amount: amount,
      onDelete: this.onItemDelete.bind(this)
    });
    this.state.donates.push(item);
    this.donateList.addItem(item);
  }

  onItemDelete(id) {
    for (let i = 0; i < this.state.donates.length; i++) {
      const donate = this.state.donates[i];
      if (donate.state.id === id) {

        this.state.total -= donate.state.amount;
        this.$total.textContent = this.state.total;
        this.state.donates.splice(i, 1);
        this.donateList.removeItem(donate);
      }
    }
  };
};