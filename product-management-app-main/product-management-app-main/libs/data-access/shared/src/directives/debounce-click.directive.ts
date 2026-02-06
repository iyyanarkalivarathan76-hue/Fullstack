import { Directive, EventEmitter, HostListener, Input, Output } from '@angular/core';

@Directive({
  selector: '[appDebounceClick]'
})
export class DebounceClickDirective {
  @Input() debounceTime = 300;
  @Output() debounceClick = new EventEmitter<Event>();

  private isDisabled = false;

  @HostListener('click', ['$event'])
  onClick(event: Event): void {
    if (this.isDisabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    this.isDisabled = true;
    this.debounceClick.emit(event);

    setTimeout(() => {
      this.isDisabled = false;
    }, this.debounceTime);
  }
}
