import React, { Component } from "react";

const COLOR_SCHEMES = [
  { backgroundColor: "#1e3a8a", color: "#ffffff" },
  { backgroundColor: "#fef08a", color: "#111827" },
];

class Content extends Component {
  constructor(props) {
    super(props);
    this.state = {
      fifthClicks: 0,
      sixthClicks: 0,
    };
  }

  handleFifthClick = () => {
    this.setState((prevState) => ({
      fifthClicks: prevState.fifthClicks + 1,
    }));
  };

  handleSixthClick = () => {
    this.setState((prevState) => ({
      sixthClicks: prevState.sixthClicks + 1,
    }));
  };

  getElementStyle(clicks) {
    if (clicks === 0) {
      return {};
    }
    return COLOR_SCHEMES[(clicks - 1) % COLOR_SCHEMES.length];
  }

  render() {
    const fifthStyle = this.getElementStyle(this.state.fifthClicks);
    const sixthStyle = this.getElementStyle(this.state.sixthClicks);

    return (
      <div className="lab-content">
        <p>
          <b>Місце народження:</b> 5 квітня 2007 року, м. Біла Церква
        </p>
        <p>
          <b>Освіта:</b> КПІ ім. Ігоря Сікорського, м. Київ
        </p>

        <p>
          <b>Хобі:</b>
        </p>
        <ul
          className="clickable-element fifth-list"
          style={fifthStyle}
          onClick={this.handleFifthClick}
        >
          <li>Веброзробка</li>
          <li>Спорт</li>
          <li>Кодінг</li>
        </ul>

        <p
          className="clickable-element"
          style={sixthStyle}
          onClick={this.handleSixthClick}
        >
          <b>Улюблені фільми:</b>
        </p>
        <ol>
          <li>&quot;Зелена Книга&quot;</li>
          <li>&quot;Інтерв&apos;ю з Богом&quot;</li>
          <li>&quot;Чудеса з небес&quot;</li>
        </ol>

        <p>
          <b>Біла Церква</b> — місто в Україні, найбільший економічний,
          культурний і освітній центр Київщини, розташований на річці Рось.
        </p>
        <p>
          Місто засноване у 1032 році київським князем Ярославом Мудрим під
          назвою Юр&apos;єв.
        </p>
        <p>
          У 1363 році місто увійшло до складу Великого князівства Литовського, а
          згодом отримало сучасну назву — Біла Церква.
        </p>
      </div>
    );
  }
}

export default Content;
