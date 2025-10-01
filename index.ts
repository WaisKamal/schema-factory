export class SchemaFactory {
  documents: any[]

  constructor(documents: any[]) {
    this.documents = documents
  }

  private getPath(obj: any, path: (string | number)[]) {
    let current = obj
    for (const key of path) {
      current = current[key]
    }
    return current
  }
  
  private setPath(obj: any, path: (string | number)[], value: any) {
    let current = obj
    for (let i = 0; i < path.length - 1; i++) {
      const key = path[i] as string | number
      if (current[key] === undefined) {
        current[key] = typeof path[i + 1] === "number" ? [] : {}
      }
      current = current[key]
    }
    const lastKey = path.at(-1) as string | number
    current[lastKey] = value
  }
  
  // Infers the schema of an object from different instances of that object
  inferSchema() {
    // Return null if no documents are given
    if (this.documents.length === 0) return null
  
    const schema = Array.isArray(this.documents[0]) ? [{}] : {}
  
    const buildSchema = (obj: any, path: (string | number)[] = []) => {
      let current = this.getPath(obj, path)
      if (typeof current === "object") {
        if (Array.isArray(current)) {
          current.forEach((element, index) => {
            if (typeof element === "object") {
              for (const key of Object.keys(element)) {
                buildSchema(obj, [...path, index, key])
              }
            } else {
              buildSchema(obj, [...path, 0])
            }
          })
        } else {
          for (const key of Object.keys(current)) {
            buildSchema(obj, [...path, key])
          }
        }
      } else {
        // Just set the type
        const type = typeof current
        const schemaPath = path.map(key => typeof key == "number" ? 0 : key)
        try {
          this.setPath(schema, schemaPath, type)
        } catch (error) {
          console.log("Error here")
        }
      }
    }
  
    for (const obj of this.documents) {
      buildSchema(obj)
    }
    return schema
  }

  getFieldValues(path: string) {
    const keys = path.split(".")
  
    const traverse = (obj: any, idx: number = 0): string[] => {
      if (obj == null) return []
      if (idx === keys.length) return [obj]
  
      const key = keys[idx] as string
  
      if (Array.isArray(obj)) {
        // Flatten results from all elements in the array
        return Array.from(
          new Set(
            obj.flatMap(item => traverse(item, idx))
          )
        )
      } else {
        return traverse(obj[key], idx + 1)
      }
    }
  
    return traverse(this.documents)
  }
}

export default SchemaFactory