import LegalPage from "../components/Legal"

export default function PrivacyPolicy(){
    return(
        <LegalPage title="Zasady użytkowania">
        <ol>
          <li>
            Informacje ogólne<br/>
            Witryna stworzona wyłącznie na potrzeby akademickie<br/>
            Nie gromadzimy żadnych danych, a poniższe podpunkty służą tylko i wyłącznie jako tymczasowe wypełnienie strony oraz nie są wiążące prawnie<br/>
          </li>
          <li>
            Cele przetwarzania danych w sklepie internetowym Przetwarzamy Twoje
            dane w następujących celach:
            <ul>
              <li>
                Realizacja zamówienia: (Art. 6 ust. 1 lit. b RODO) – dane są
                niezbędne do zawarcia i wykonania umowy sprzedaży, wystawienia
                rachunku lub faktury oraz dostarczenia towaru.
              </li>
              <li>
                Obowiązki podatkowe i księgowe: (Art. 6 ust. 1 lit. c RODO) –
                przechowywanie dokumentacji wymaganej przez przepisy prawa.
              </li>
              <li>
                Obsługa reklamacji i zwrotów: Przetwarzanie danych w celu
                rozpatrzenia zgłoszeń i zwrotu środków.
              </li>
              <li>
                Marketing bezpośredni: Przesyłanie informacji o promocjach
                (wyłącznie za Twoją zgodą – zapis do Newslettera).
              </li>
              <li>
                Odzyskiwanie porzuconych koszyków: Jeśli przerwiesz zakupy,
                możemy wysłać Ci przypomnienie (jeśli wyraziłeś zgodę na cookies
                marketingowe).
              </li>
            </ul>
          </li>
          <li>
            Rodzaj zbieranych danych<br />
            Do realizacji zakupów potrzebujemy od Ciebie:
            <ul>
              <li>Imię i nazwisko</li>
              <li>Adres zamieszkania (ulica, kod pocztowy, miasto)</li>
              <li>Adres e-mail (do potwierdzenia zamówienia)</li>
              <li>Opcjonalnie: Dane firmy i NIP (do faktury VAT)</li>
            </ul>
          </li>
          <li>
            Odbiorcy danych (Komu przekazujemy Twoje dane?)<br />
            Aby Twoje zamówienie zostało zrealizowane, musimy udostępnić dane
            zaufanym partnerom:
            <ul>
              <li>
                Operatorzy płatności: np. [Przelewy24 / PayU / PayPal / Stripe /
                Autopay] – w celu procesowania płatności online.
              </li>
              <li>Dostawcy usług księgowych.</li>
              <li>
                Dostawcy hostingu i systemów e-commerce: Podmioty utrzymujące
                sklep na serwerze.
              </li>
            </ul>
          </li>
          <li>
            Okres przechowywania danych
            <ul>
              <li>
                Dane dotyczące zamówień: przez okres 5 lat, licząc od końca roku
                kalendarzowego, w którym upłynął termin płatności podatku
                (zgodnie z przepisami prawa podatkowego).
              </li>
              <li>
                Dane do celów marketingowych: do czasu wycofania zgody lub
                wniesienia sprzeciwu.
              </li>
              <li>
                Konta użytkowników: do czasu zgłoszenia żądania usunięcia konta.
              </li>
            </ul>
          </li>
          <li>
            Twoje prawa<br />
            Masz prawo do: dostępu do danych, ich sprostowania, usunięcia,
            ograniczenia przetwarzania, przenoszenia danych oraz wniesienia
            sprzeciwu. W sprawach związanych z danymi prosimy o kontakt na:
            s103406@pollub.edu.pl.
          </li>
          <li>
            Pliki Cookies i technologie śledzące<br />
            Sklep wykorzystuje ciasteczka do:
            <ul>
              <li>Zapamiętywania produktów dodanych do koszyka.</li>
              <li>Utrzymania sesji po zalogowaniu.</li>
              <li>
                Analityki (Google Analytics) oraz personalizacji reklam (Meta
                Pixel / Google Ads).
              </li>
            </ul>
          </li>
        </ol>
    </LegalPage>
    )
}