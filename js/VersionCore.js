
class VersionCore {
    static info = {"number": "160", "hash": "A33B41"};
    static get display() {
        return `CORE_V${this.info.number} [${this.info.hash}]`;
    }
}
