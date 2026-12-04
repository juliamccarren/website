
class VersionCore {
    static info = {"number": "162", "hash": "E3C30E"};
    static get display() {
        return `CORE_V${this.info.number} [${this.info.hash}]`;
    }
}
