import LegalPage from "../components/Legal.jsx";

export default function TOS() {
  return (
    <LegalPage title="Zasady użytkowania">
      <ol>
        <li>
          Postanowienia ogólne
          <br />
          Niniejszy regulamin określa zasady korzystania z platformy Online
          Hosting, dostępnej pod adresem www.onlinehosting.com. Właścicielem
          serwisu jest Online Hosting z siedzibą w Lublin. Korzystanie z Usługi
          oznacza akceptację niniejszego regulaminu.
        </li>
        <li>
          Definicje
          <ul>
            <li>
              Usługa Chmurowa – udostępnianie przestrzeni dyskowej, mocy
              obliczeniowej lub aplikacji w modelu SaaS.
            </li>
            <li>
              Użytkownik – osoba fizyczna lub prawna korzystająca z Usługi.
            </li>
            <li>
              Dane Użytkownika – wszelkie pliki, dane i informacje przesyłane
              przez Użytkownika do chmury.
            </li>
          </ul>
        </li>
        <li>
          Konto Użytkownika i Bezpieczeństwo
          <ul>
            <li>
              Rejestracja konta wymaga podania prawdziwych danych oraz adresu
              e-mail.
            </li>
            <li>
              Odpowiedzialność za hasło: Użytkownik jest wyłącznie
              odpowiedzialny za zachowanie poufności swoich danych logowania.
              Wszystkie działania wykonane z poziomu konta uznaje się za
              działania Użytkownika.
            </li>
            <li>
              Użytkownik zobowiązuje się do niezwłocznego powiadomienia
              Administratora o podejrzeniu włamania na konto.
            </li>
          </ul>
        </li>
        <li>
          Zasady korzystania z Usługi (Fair Usage Policy)
          <br />
          Zabrania się:
          <ul>
            <li>
              Przechowywania lub przesyłania treści nielegalnych (naruszających
              prawa autorskie, materiałów pornograficznych z udziałem
              małoletnich, treści szerzących nienawiść).
            </li>
            <li>Rozsyłania niezamówionej informacji handlowej (SPAM).</li>
            <li>
              Wykonywania ataków typu DoS/DDoS, skanowania luk w
              zabezpieczeniach lub infekowania serwerów złośliwym
              oprogramowaniem.
            </li>
            <li>
              Przeciążania infrastruktury w sposób wykraczający poza normalne
              użytkowanie (chyba że umowa stanowi inaczej).
            </li>
          </ul>
        </li>
        <li>
          Płatności i Subskrypcje
          <ul>
            <li>
              Usługi są świadczone w modelu subskrypcyjnym (miesięcznym/rocznym)
              zgodnie z aktualnym Cennikiem.
            </li>
            <li>
              Brak wpłaty w terminie skutkuje zablokowaniem dostępu do Usługi, a
              po upływie [np. 30 dni] – całkowitym usunięciem Danych
              Użytkownika z serwerów.
            </li>
            <li>Wszystkie ceny podane w Cenniku są cenami Netto.</li>
          </ul>
        </li>
        <li>
          Gwarancja Dostępności (SLA) i Odpowiedzialność
          <br />
          Administrator dokłada wszelkich starań, aby zapewnić dostępność usługi
          na poziomie 99,9% w skali roku.
          <br />
          Wyłączenie odpowiedzialności: Administrator nie ponosi
          odpowiedzialności za:
          <ul>
            <li>
              Utratę danych spowodowaną awarią sprzętu, jeśli Użytkownik nie
              sporządzał kopii zapasowych we własnym zakresie.
            </li>
            <li>
              Przerwy w dostawie prądu lub internetu po stronie dostawców
              zewnętrznych.
            </li>
            <li>Skutki przejęcia hasła Użytkownika przez osoby trzecie.</li>
            <li>
              Łączna odpowiedzialność odszkodowawcza Administratora jest
              ograniczona do kwoty wpłaconej przez Użytkownika za ostatni okres
              rozliczeniowy.
            </li>
          </ul>
        </li>
        <li>
          Własność danych i poufność
          <ul>
            <li>
              Własność: Wszystkie dane wgrane do chmury pozostają wyłączną
              własnością Użytkownika. Serwis nie rości sobie żadnych praw
              autorskich do plików Użytkownika.
            </li>
            <li>
              Poufność: Administrator nie przegląda treści plików Użytkownika,
              chyba że wymaga tego nakaz organów ścigania lub jest to niezbędne
              do rozwiązania problemu technicznego na wyraźną prośbę
              Użytkownika.
            </li>
          </ul>
        </li>
        <li>
          Rozwiązanie Umowy
          <ul>
            <li>
              Użytkownik może zrezygnować z Usługi w dowolnym momencie poprzez
              panel zarządzania kontem.
            </li>
            <li>
              Administrator zastrzega sobie prawo do natychmiastowego
              zablokowania konta w przypadku rażącego naruszenia punktu 4
              (Zasady korzystania).
            </li>
          </ul>
        </li>
        <li>
          Postanowienia końcowe
          <ul>
            <li>
              Regulamin może ulec zmianie. O zmianach Użytkownicy zostaną
              poinformowani drogą mailową z 14-dniowym wyprzedzeniem.
            </li>
            <li>
              W sprawach nieuregulowanych zastosowanie mają przepisy Kodeksu
              Cywilnego oraz RODO.
            </li>
          </ul>
        </li>
      </ol>
    </LegalPage>
  );
}