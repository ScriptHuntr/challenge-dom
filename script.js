(() => {
  "use strict";

  /* ---------------------------------------------------------------
     Static demo exchange rates (value of 1 USD in each currency).
     No live API is called here — swap this object for a fetch()
     to a real exchange-rate API if you want live rates.
  ---------------------------------------------------------------- */
  const RATES = {
    USD: { rate: 1,      name: "US Dollar",        symbol: "$"  },
    EUR: { rate: 0.92,   name: "Euro",              symbol: "€"  },
    GBP: { rate: 0.79,   name: "British Pound",     symbol: "£"  },
    DZD: { rate: 134.50, name: "Algerian Dinar",    symbol: "DA" },
    MAD: { rate: 9.90,   name: "Moroccan Dirham",   symbol: "DH" },
    TND: { rate: 3.10,   name: "Tunisian Dinar",    symbol: "DT" },
    JPY: { rate: 157.0,  name: "Japanese Yen",      symbol: "¥"  },
    CAD: { rate: 1.37,   name: "Canadian Dollar",   symbol: "$"  },
    CHF: { rate: 0.90,   name: "Swiss Franc",       symbol: "Fr" },
    AUD: { rate: 1.52,   name: "Australian Dollar", symbol: "$"  },
    CNY: { rate: 7.25,   name: "Chinese Yuan",      symbol: "¥"  },
    SAR: { rate: 3.75,   name: "Saudi Riyal",       symbol: "﷼"  },
  };

  const DEFAULT_FROM = "DZD";
  const DEFAULT_TO   = "USD";

  const form         = document.getElementById("converter-form");
  const amountInput  = document.getElementById("amount");
  const fromSelect   = document.getElementById("from");
  const toSelect     = document.getElementById("to");
  const swapBtn      = document.getElementById("swap");
  const resetBtn     = document.getElementById("resetBtn");
  const watermark    = document.getElementById("fromSymbol");
  const ticker       = document.getElementById("ticker");
  const resultAmount = document.getElementById("resultAmount");

  function populateSelects() {
    const codes = Object.keys(RATES);
    [fromSelect, toSelect].forEach((select) => {
      select.innerHTML = codes
        .map((code) => `<option value="${code}">${code} — ${RATES[code].name}</option>`)
        .join("");
    });
    fromSelect.value = DEFAULT_FROM;
    toSelect.value = DEFAULT_TO;
  }

  function updateWatermark() {
    watermark.textContent = RATES[fromSelect.value].symbol;
  }

  function formatNumber(value) {
    return value.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  function convert(amount, fromCode, toCode) {
    const usdAmount = amount / RATES[fromCode].rate;
    return usdAmount * RATES[toCode].rate;
  }

  function renderResult(amount, fromCode, toCode) {
    const converted = convert(amount, fromCode, toCode);
    const unitRate = convert(1, fromCode, toCode);

    ticker.innerHTML = `1&nbsp;${fromCode}&nbsp;=&nbsp;${formatNumber(unitRate)}&nbsp;${toCode}`;
    resultAmount.textContent = `${RATES[toCode].symbol} ${formatNumber(converted)} ${toCode}`;

    resultAmount.classList.remove("updated");
    // force reflow so the animation can retrigger on repeated conversions
    void resultAmount.offsetWidth;
    resultAmount.classList.add("updated");
  }

  function resetResult() {
    ticker.innerHTML = `1&nbsp;${fromSelect.value}&nbsp;=&nbsp;${formatNumber(
      convert(1, fromSelect.value, toSelect.value)
    )}&nbsp;${toSelect.value}`;
    resultAmount.textContent = "—";
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const amount = parseFloat(amountInput.value);

    if (isNaN(amount) || amount < 0) {
      amountInput.focus();
      return;
    }

    renderResult(amount, fromSelect.value, toSelect.value);
  });

  swapBtn.addEventListener("click", () => {
    const temp = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = temp;

    swapBtn.classList.toggle("spun");
    updateWatermark();

    const amount = parseFloat(amountInput.value);
    if (!isNaN(amount) && amount >= 0) {
      renderResult(amount, fromSelect.value, toSelect.value);
    } else {
      resetResult();
    }
  });

  fromSelect.addEventListener("change", () => {
    updateWatermark();
  });

  resetBtn.addEventListener("click", () => {
    form.reset();
    fromSelect.value = DEFAULT_FROM;
    toSelect.value = DEFAULT_TO;
    swapBtn.classList.remove("spun");
    updateWatermark();
    resetResult();
  });

  populateSelects();
  updateWatermark();
  resetResult();
})();
