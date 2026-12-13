import ArticleSection from "../components/ArticleSection.jsx";

export default function About() {
  return (
    <>
      <ArticleSection title="Dlaczego warto nam zaufać">
        <table>
          <thead>
            <tr>
              <th scope="col">Cecha</th>
              <th scope="col">Korzyść</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Uptime 99.9%</td>
              <td>Twoja strona jest dostępna dla klientów przez całą dobę.</td>
            </tr>
            <tr>
              <td>Dyski NVMe SSD</td>
              <td>
                Nawet do 10x szybszy odczyt danych w porównaniu do standardowych
                dysków.
              </td>
            </tr>
            <tr>
              <td>Ochrona Anty-DDoS</td>
              <td>
                Zaawansowane systemy filtrujące ruch, chroniące przed atakami
                hakerskimi.
              </td>
            </tr>
            <tr>
              <td>Wstarcie 24/7</td>
              <td>
                Zespół techniczny gotowy do pomocy w każdej minucie dnia i
                nocy.
              </td>
            </tr>
          </tbody>
        </table>
      </ArticleSection>

      <ArticleSection title="Nasze Rozwiązania">
        <ul>
          <li>
            <b>Serwery VPS (Virtual Private Server):</b> Idealne dla
            rozwijających się projektów, sklepów e-commerce i portali
            informacyjnych. Pełna izolacja zasobów w atrakcyjnej cenie.
          </li>
          <li>
            <b>Serwery Dedykowane:</b> Najwyższa wydajność i pełna kontrola nad
            sprzętem. Rozwiązanie dla najbardziej wymagających systemów i
            korporacyjnych baz danych.
          </li>
          <li>
            <b>Hosting zarządzany:</b> My zajmujemy się techniką, Ty zajmujesz
            się biznesem. Pełna opieka administracyjna nad Twoim serwerem.
          </li>
        </ul>
      </ArticleSection>

      <ArticleSection title="Technologia i Bezpieczeństwo">
        <p>
          Nasze centrum danych spełnia najwyższe standardy bezpieczeństwa (Tier
          III). Każdy serwer jest monitorowany w czasie rzeczywistym, co pozwala
          nam reagować na potencjalne anomalie, zanim wpłyną one na działanie
          Twojej witryny.
        </p>
        <ul>
          <li>
            Codzienne Backup_y: Twoje dane są bezpieczne i gotowe do
            przywrócenia w dowolnym momencie.
          </li>
          <li>
            Lokalizacja: Serwery w sercu Europy zapewniają niskie opóźnienia
            (ping) dla użytkowników z Polski i UE.
          </li>
        </ul>
      </ArticleSection>
    </>
  );
}