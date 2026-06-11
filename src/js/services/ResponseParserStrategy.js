/**
 * Strategy Pattern: Defines a family of parsing algorithms, encapsulates each one, 
 * and makes them interchangeable. ResponseParser Strategy allows the controllers 
 * to vary the response parsing independently from the core generation logic.
 */

export class ResponseParserStrategy {
    parse(responseText) {
        throw new Error("Method 'parse()' must be implemented.");
    }
}

export class ThreeSectionParser extends ResponseParserStrategy {
    constructor(section1Name, section2Name, section3Name) {
        super();
        this.s1Name = section1Name;
        this.s2Name = section2Name;
        this.s3Name = section3Name;
    }

    parse(responseText) {
        let sections = responseText.split(/\s*===SPLIT===\s*/);
      
        if (sections.length < 3) {
            const regexS1 = new RegExp(`(?:SECTION 1|##)(?:\\s*:|-)*\\s*(?:${this.s1Name})?\\s*`, 'i');
            const regexS2 = new RegExp(`(?:SECTION 2|##)(?:\\s*:|-)*\\s*(?:${this.s2Name})?\\s*`, 'i');
            const regexS3 = new RegExp(`(?:SECTION 3|##)(?:\\s*:|-)*\\s*(?:${this.s3Name})?\\s*`, 'i');

            let s1 = responseText.split(regexS1)[1];
            if (s1 !== undefined) {
               let part1 = s1.split(new RegExp(`(?:SECTION 2|##)(?:\\s*:|-)*\\s*(?:${this.s2Name})?\\s*`, 'i'))[0];
               let s2 = responseText.split(regexS2)[1];
               if (s2 !== undefined) {
                   let part2 = s2.split(new RegExp(`(?:SECTION 3|##)(?:\\s*:|-)*\\s*(?:${this.s3Name})?\\s*`, 'i'))[0];
                   let s3 = responseText.split(regexS3)[1];
                   if (s3 !== undefined) {
                        sections = [part1.replace(/^[:-]/, '').trim(), part2.replace(/^[:-]/, '').trim(), s3.replace(/^[:-]/, '').trim()];
                   }
               }
            }
        }

        return {
            part1: (sections[0] || "").trim() || `Unable to generate ${this.s1Name}.`,
            part2: (sections[1] || "").trim() || `Unable to generate ${this.s2Name}.`,
            part3: (sections[2] || "").trim() || `Unable to generate ${this.s3Name}.`
        };
    }
}

export class FourSectionParser extends ResponseParserStrategy {
    constructor(section1Name, section2Name, section3Name, section4Name) {
        super();
        this.s1Name = section1Name;
        this.s2Name = section2Name;
        this.s3Name = section3Name;
        this.s4Name = section4Name;
    }

    parse(responseText) {
        let sections = responseText.split(/\s*===SPLIT===\s*/);
      
        if (sections.length < 4) {
            // Very naive fallback if model fails to use ===SPLIT=== properly
            const regexS1 = new RegExp(`(?:SECTION 1|##)(?:\\s*:|-)*\\s*(?:${this.s1Name})?\\s*`, 'i');
            const regexS2 = new RegExp(`(?:SECTION 2|##)(?:\\s*:|-)*\\s*(?:${this.s2Name})?\\s*`, 'i');
            const regexS3 = new RegExp(`(?:SECTION 3|##)(?:\\s*:|-)*\\s*(?:${this.s3Name})?\\s*`, 'i');
            const regexS4 = new RegExp(`(?:SECTION 4|##)(?:\\s*:|-)*\\s*(?:${this.s4Name})?\\s*`, 'i');

            let s1 = responseText.split(regexS1)[1];
            if (s1 !== undefined) {
               let part1 = s1.split(new RegExp(`(?:SECTION 2|##)(?:\\s*:|-)*\\s*(?:${this.s2Name})?\\s*`, 'i'))[0];
               let s2 = responseText.split(regexS2)[1];
               if (s2 !== undefined) {
                   let part2 = s2.split(new RegExp(`(?:SECTION 3|##)(?:\\s*:|-)*\\s*(?:${this.s3Name})?\\s*`, 'i'))[0];
                   let s3 = responseText.split(regexS3)[1];
                   if (s3 !== undefined) {
                       let part3 = s3.split(new RegExp(`(?:SECTION 4|##)(?:\\s*:|-)*\\s*(?:${this.s4Name})?\\s*`, 'i'))[0];
                       let s4 = responseText.split(regexS4)[1];
                       if (s4 !== undefined) {
                           sections = [
                               part1.replace(/^[:-]/, '').trim(), 
                               part2.replace(/^[:-]/, '').trim(), 
                               part3.replace(/^[:-]/, '').trim(),
                               s4.replace(/^[:-]/, '').trim()
                           ];
                       }
                   }
               }
            }
        }

        return {
            part1: (sections[0] || "").trim() || `Unable to generate ${this.s1Name}.`,
            part2: (sections[1] || "").trim() || `Unable to generate ${this.s2Name}.`,
            part3: (sections[2] || "").trim() || `Unable to generate ${this.s3Name}.`,
            part4: (sections[3] || "").trim() || `Unable to generate ${this.s4Name}.`
        };
    }
}
