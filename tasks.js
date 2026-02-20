/******************************************************************************
OPPGAVE 1

Din første oppgave er å koble denne JavaScript-filen til index.html-filen
ved å bruke en av metodene vi viste i første forelesning.

<-- Finn index.html-filen i filutforskeren og koble den til denne filen,
javascript.js
******************************************************************************/

// Ta ein titt i index.html :)

/******************************************************************************
OPPGAVE 2

I forrige undervisning lærte vi hvordan man lager variabler som kan holde ulike
typer verdier. Lag noen variabler med følgende datatyper:
- String (tekst)
- Number (tall)
- Boolean (sann/usann)
- Array (liste)

Du kan velge hva innholdet i variablene skal være. Prøv å bruke både let og 
const når du definerer variablene.
******************************************************************************/

const strengePer = 'eg er ein streng av teikn';
console.log(strengePer);
let tanteSofie = "eg er og ein streng, men med dobbelt hermeteikn";
console.log(tanteSofie);
tanteSofie = `${strengePer}, men ikkje av typen streng. Eg er ein "template literal", og \
slipp å bryte ut for mange spesialteikn. I tillegg kan eg ha variablar i meg \
med \${}, og kan brytast over fleire linjer i koden.
`;
console.log(tanteSofie);

const eitTal = 23;
console.log(`eitTal: ${eitTal}.`);
const eitTalTil = 7.34;
console.log(`eitTalTil: ${eitTalTil}.`);
let sumAvTala = eitTal + eitTalTil;
console.log(`sum: ${sumAvTala}.`);

let isTrue = false;
if (!isTrue) {
	console.log(`isTrue: ${isTrue}`);
}
isTrue = true;
if (!!isTrue) {
	console.log(`Vi kallar ofte <!> for not, men den heiter eigentleg bang eller <i>nverse operator. \
(Utropsteiknet er ein i snudd på hodet). Det er ingenting i vegen for å snu ein snudd verdi, \
altså bangbang eller double bang, som i dette tilfellet gjorde at loopen kjøyrde. Dette kan \
vere nyttig for å først konvertere ein anna datatype til bool, men då invertert, og så snu \
han tilbake. (Sjekke om han er "truthy" eller "falsy")(t.d. om ein streng eller eigenskap er \
null eller har verdi)
	`);
}

const tabell = [0, 1, 'hei', true];
// Det kan sjå ut som om tabell ikkje er const då du kan endre verdier i tabellen, men det er berre
// assignment som er forbode. Derfor kan han ikkje bli til noko anna enn ein tabell.
tabell.push(2);
console.log(tabell);

/******************************************************************************
OPPGAVE 3

Prøv ut noen av operatorene vi så på i forrige forelesning:
- Matematiske operatorer: +, -, /, *
- Forkortede operatorer: ++, --, +=, -=

Skriv noen eksempler der du tester disse operatorene.
******************************************************************************/

console.log(sumAvTala += eitTal);
console.log(++sumAvTala);
// Dette blir strengsamankopling.
console.log(sumAvTala += tanteSofie);

/******************************************************************************
OPPGAVE 4

Skriv en IF/ELSE-betingelse som sjekker følgende:
1. At userName ikke er tom ("").
2. At userAge er 18 eller eldre.
3. At userIsBlocked er false.

(TIPS: Bruk && (logisk OG) for å sjekke alle tre betingelsene i én IF-setning.)

- Hvis alle disse betingelsene er oppfylt, skal du sette variabelen
userIsLoggedIn til true og goToPage til "/home". Deretter skriver du ut en 
velkomstmelding med console.log.

- Hvis noen av betingelsene IKKE er oppfylt, skal du skrive ut en feilmelding
med console.log.

Prøv å endre verdiene på variablene for å sikre at IF/ELSE-setningen din 
håndterer alle tilfeller korrekt.
******************************************************************************/

let userName = "";
let userAge = 18;
let userIsLoggedIn = false;
let userIsBlocked = false;
let goToPage = "";

// Utskriven negativ filtrering.
if (!userName) {
	console.log('Brukarnamnet er tomt!');
}
else if (userAge < 18) {
	console.log('Brukar er under 18!');
}
else if (userIsBlocked) {
	console.log('Brunar er blokkert... Kva har du gjort??');
}
else {
	userIsLoggedIn = true;
	goToPage = "/home.html";
	console.log(`Velkomen heim ${userName}!`);
}

userName = "Rettleiar";

// Kombinert happy path
if (!!userName && userAge >= 18 && !userIsBlocked) {
	userIsLoggedIn = true;
	goToPage = "/home.html";
	console.log(`Velkomen heim skal du vere, ${userName}!`);
}

/******************************************************************************
OPPGAVE 5

Lag en variabel kalt userTitle og sett innholdet til å være:
- "Mr." hvis userMale er true, eller
- "Mrs." hvis userMale er false.

Bruk en ternary conditional for dette:

const variabel = betingelse ? "hvis sann" : "hvis usann";

Prøv å endre userMale til både true og false og bruk console.log for å sjekke
at betingelsen din fungerer som den skal.
******************************************************************************/
// Lille luringen prøvde å sette userMale til ein const for å lage snublefelle! >.<
const userMale = false;
let isMale = true;
let isOkWithBinGenderedTitle = false;

let userTitle = !isOkWithBinGenderedTitle ? null : isMale ? 'Mr.' : 'Mrs.';

// Sad path guarding.
if (userTitle === null) {
	const reasoning = isOkWithBinGenderedTitle ?
		'Du har ein bug i koden din' :
		'Brukaren vil ikkje at du skal nytte titlar for binære sosiale kjønn.'
	console.log(`userTitle er null. ${reasoning}`);
}

isOkWithBinGenderedTitle = true;
isMale = false;
userTitle = !isOkWithBinGenderedTitle ? null : isMale ? 'Mr.' : 'Mrs.';
console.log(`Hello ${userTitle} ${userName}! Somebody should update the server \
titling system to accommodate non-binary gender roles, or even better; \
performative or fluid gender roles. :) Then this would probably become a switch statement. \
Fun fact: did you know that Mrs. has its origin as a contraction of Mistress? \
It had different assosiations back then.`
);

