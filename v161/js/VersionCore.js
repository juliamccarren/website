
class VersionCore {
    static info = {"number": "161", "hash": "3154DE"};
    static get display() {
        return `CORE_V${this.info.number} [${this.info.hash}]`;
    }
}
