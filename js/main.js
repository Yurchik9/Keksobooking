const TYPE_OFFER = ["palace", "flat", "house", "bungalow"]
const TIME_OFFER = ["12:00", "13:00", "14:00"]
const FEATURES_OFFER = ["wifi", "dishwasher", "parking", "washer", "elevator", "conditioner"]
const PHOTOS_OFFER = [
    "http://o0.github.io/assets/images/tokyo/hotel1.jpg",
    "http://o0.github.io/assets/images/tokyo/hotel2.jpg",
    "http://o0.github.io/assets/images/tokyo/hotel3.jpg"]


function generateInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min
}
function generateFloat(min, max) {
    return +(Math.random() * (max - min + 1) + min).toFixed(5)
}

function shuffleArray(array) {
    let arr = array.slice()
    let i = arr.length, j, temp
    while (--i > 0){
        j = Math.floor(Math.random()*(i+1))
        temp = arr[i]
        arr[i] = arr[j]
        arr[j] = temp
    }
    return arr
}


function randomArray(arr){
    const shuffledArray = shuffleArray(arr)
    const lengthArray = generateInt(1, arr.length)
    return shuffledArray.slice(0 , lengthArray)
}


function Author() {
    const numAvatar = String(generateInt(1, 8)).padStart(2, "0")
    this.avatar = `img/avatars/user${numAvatar}.png`
}

function Location() {
    this.x = generateFloat(35.65000, 35.70000)
    this.y = generateFloat(139.70000, 139.80000)
}

function Offer(location) {
    this.title = "Some title"
    this.address = `X:${location.x}, Y:${location.y}`
    this.price = generateInt(999, 9999)
    this.type = TYPE_OFFER[generateInt(0, TYPE_OFFER.length - 1)]
    this.rooms = generateInt(1, 6)
    this.guests = generateInt(1, 12)
    this.checkin = TIME_OFFER[generateInt(0, TIME_OFFER.length - 1)]
    this.checkout = TIME_OFFER[generateInt(0, TIME_OFFER.length - 1)]
    this.features = randomArray(FEATURES_OFFER)
    this.description = "Some description"
    this.photos = randomArray(PHOTOS_OFFER)
}

function Advertisement() {
    this.author = new Author();
    this.location = new Location();
    this.offer = new Offer(this.location);
}

function generateAdvertisement(count){
    return Array.from({length: count}, () => new Advertisement())
}

const ad = generateAdvertisement(10)

console.log(ad)
